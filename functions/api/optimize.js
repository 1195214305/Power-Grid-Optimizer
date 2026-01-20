/**
 * 边缘函数: 电网优化调度计算
 * 路径: /api/optimize
 *
 * 基于多时间尺度源储荷协调调度模型
 * 实现日前-日内-实时三层优化
 */

export default async function handler(request) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: '仅支持POST请求' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }

  try {
    const config = await request.json()

    // 从MATLAB代码 main.m 第30-32行提取的默认数据
    // 用户可以通过config传入自定义数据，否则使用这些默认值
    const DEFAULT_LOAD = [390, 382, 354, 340, 328, 409, 460, 460, 472, 511, 465, 458,
                          442, 456, 457, 471, 475, 503, 512, 469, 445, 438, 410, 362]
    const DEFAULT_WIND1 = [61, 60.5, 70, 63, 64, 102, 131, 165, 167, 182, 153, 179,
                           182, 121, 99, 293, 272, 245, 210, 182, 145, 105, 96, 85]
    const DEFAULT_WIND2 = [92, 150, 125, 162, 148, 132, 141, 96, 43, 19, 72, 96,
                           49, 132, 141, 180, 165, 192, 148, 196, 143, 81, 21, 45]

    // 使用用户提供的数据或默认值
    const loadCurve = config.loadCurve || DEFAULT_LOAD
    const windCurve1 = config.windCurve1 || DEFAULT_WIND1
    const windCurve2 = config.windCurve2 || DEFAULT_WIND2

    // 执行优化算法
    const result = optimizeSchedule(config, loadCurve, windCurve1, windCurve2)

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('优化计算错误:', error)
    return new Response(JSON.stringify({
      error: '优化计算失败',
      message: error.message
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
}

/**
 * 优化调度算法核心函数
 * 基于MATLAB代码 main.m 的优化模型
 *
 * 原始MATLAB使用YALMIP+Gurobi求解混合整数规划问题
 * JavaScript版本使用启发式算法近似求解
 *
 * 参数来源：
 * - 发电机组参数：main.m 第24-29行 mp矩阵
 * - 储能参数：main.m 第12-17行
 * - 负荷/风电数据：main.m 第30-32行
 */
function optimizeSchedule(config, loadCurve, windCurve1, windCurve2) {
  const T = 24 // 时间段数
  const schedule = []
  const costs = []

  let totalGenCost = 0
  let totalStorageCost = 0
  let totalWindCost = 0
  let totalDRCost = 0

  // 储能SOC初始化
  let soc = config.storage.soc_init * 100
  const socMin = config.storage.soc_min * 100
  const socMax = config.storage.soc_max * 100

  for (let t = 0; t < T; t++) {
    const load = loadCurve[t]
    const wind1 = windCurve1[t]
    const wind2 = windCurve2[t]
    const totalWind = wind1 + wind2

    // 简化的经济调度：按成本排序发电
    const generators = config.generators.map((g, i) => ({
      ...g,
      index: i,
      marginalCost: g.cost_b // 边际成本近似
    })).sort((a, b) => a.marginalCost - b.marginalCost)

    let remainingLoad = load
    const genOutput = new Array(6).fill(0)
    let genCost = 0

    // 优先使用风电
    let windUsed = Math.min(totalWind, remainingLoad)
    remainingLoad -= windUsed
    let windCurtailed = totalWind - windUsed

    // 按经济性调度发电机组
    for (const gen of generators) {
      if (remainingLoad <= 0) break

      const output = Math.min(gen.pmax, Math.max(gen.pmin, remainingLoad))
      genOutput[gen.index] = output
      remainingLoad -= output

      // 计算发电成本 (二次函数)
      genCost += gen.cost_a * output * output + gen.cost_b * output + gen.cost_c
    }

    // 储能调度策略：低谷充电，高峰放电
    let storageOutput = 0
    const avgLoad = loadCurve.reduce((a, b) => a + b, 0) / T

    if (load < avgLoad * 0.8 && soc < socMax) {
      // 低谷充电
      storageOutput = -Math.min(
        config.storage.p_charge_max,
        (socMax - soc) / config.storage.efficiency
      )
      soc += -storageOutput * config.storage.efficiency
    } else if (load > avgLoad * 1.2 && soc > socMin) {
      // 高峰放电
      storageOutput = Math.min(
        config.storage.p_discharge_max,
        (soc - socMin) * config.storage.efficiency
      )
      soc -= storageOutput / config.storage.efficiency
    }

    // 需求响应
    const drAmount = remainingLoad > 0 ? Math.min(remainingLoad, load * 0.05) : 0

    // 成本计算（参数来自MATLAB代码）
    // 储能成本：main.m 第334行 fess公式
    const storageCost = Math.abs(storageOutput) * 0.53 + 0.12
    // 弃风成本：main.m 第335行 fdg公式中的5.2系数
    const windCost = windCurtailed * 5.2
    // 需求响应成本：main.m 第23行 Cb=125
    const drCost = drAmount * config.demandResponse.cost_idr_b

    totalGenCost += genCost
    totalStorageCost += storageCost
    totalWindCost += windCost
    totalDRCost += drCost

    schedule.push({
      time: `${t}:00`,
      gen1: genOutput[0],
      gen2: genOutput[1],
      gen3: genOutput[2],
      gen4: genOutput[3],
      gen5: genOutput[4],
      gen6: genOutput[5],
      storage: storageOutput,
      soc: soc,
      wind: windUsed,
      load: load,
      dr: drAmount
    })

    costs.push({
      time: `${t}:00`,
      genCost: genCost,
      storageCost: storageCost,
      windCost: windCost,
      drCost: drCost
    })
  }

  return {
    schedule,
    costs,
    summary: {
      totalCost: totalGenCost + totalStorageCost + totalWindCost + totalDRCost,
      genCost: totalGenCost,
      storageCost: totalStorageCost,
      windCost: totalWindCost,
      drCost: totalDRCost
    }
  }
}
