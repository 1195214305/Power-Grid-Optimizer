/**
 * 边缘函数: AI智能助手对话
 * 路径: /api/chat
 *
 * 集成千问API，提供电网调度相关问题解答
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
    const { messages, apiKey } = await request.json()

    if (!apiKey) {
      return new Response(JSON.stringify({
        error: '缺少API Key',
        reply: '请在设置中配置千问API Key后再使用AI助手功能。'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 系统提示词：专业的电网调度助手
    const systemPrompt = `你是一个专业的电力系统优化调度专家，精通多时间尺度源储荷协调调度理论。
你的任务是帮助用户理解和使用电网智能调度优化系统。

你可以回答以下类型的问题：
1. 多时间尺度优化的原理和方法
2. 发电机组、储能系统、风电等参数的设置建议
3. 优化结果的分析和解读
4. 需求响应机制的工作原理
5. 系统使用指导

请用简洁、专业但易懂的语言回答问题。`

    // 调用千问API
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen-plus',
        input: {
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages
          ]
        },
        parameters: {
          temperature: 0.7,
          max_tokens: 1500
        }
      })
    })

    if (!response.ok) {
      throw new Error(`千问API调用失败: ${response.status}`)
    }

    const data = await response.json()
    const reply = data.output?.text || '抱歉，我暂时无法回答这个问题。'

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('AI对话错误:', error)

    // 返回友好的错误提示
    return new Response(JSON.stringify({
      reply: '抱歉，AI服务暂时不可用。可能的原因：\n1. API Key配置错误\n2. 网络连接问题\n3. API调用额度不足\n\n请检查配置后重试。'
    }), {
      status: 200, // 返回200以便前端正常显示错误信息
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
}
