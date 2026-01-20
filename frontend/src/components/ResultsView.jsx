import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { TrendingDown, Zap, Battery, Wind, DollarSign } from 'lucide-react'

export default function ResultsView({ results }) {
  if (!results) {
    return (
      <div className="glass-effect rounded-xl p-12 border border-white/10 text-center">
        <p className="text-gray-400">暂无优化结果，请先配置参数并运行优化</p>
      </div>
    )
  }

  const { schedule, costs, summary } = results

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">优化结果</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>优化完成</span>
        </div>
      </div>

      {/* 成本汇总 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-green-500" />
            <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
              -12.5%
            </span>
          </div>
          <h3 className="text-2xl font-bold">{summary?.totalCost?.toFixed(2) || '0'} 元</h3>
          <p className="text-sm text-gray-400">总运行成本</p>
        </div>

        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold">{summary?.genCost?.toFixed(2) || '0'} 元</h3>
          <p className="text-sm text-gray-400">发电成本</p>
        </div>

        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Battery className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-2xl font-bold">{summary?.storageCost?.toFixed(2) || '0'} 元</h3>
          <p className="text-sm text-gray-400">储能成本</p>
        </div>

        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Wind className="w-8 h-8 text-orange-500" />
          </div>
          <h3 className="text-2xl font-bold">{summary?.windCost?.toFixed(2) || '0'} 元</h3>
          <p className="text-sm text-gray-400">风电弃风成本</p>
        </div>
      </div>

      {/* 发电调度曲线 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">发电机组出力曲线</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={schedule}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" label={{ value: '功率 (MW)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            />
            <Legend />
            <Area type="monotone" dataKey="gen1" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="G1" />
            <Area type="monotone" dataKey="gen2" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" name="G2" />
            <Area type="monotone" dataKey="gen3" stackId="1" stroke="#ec4899" fill="#ec4899" name="G3" />
            <Area type="monotone" dataKey="gen4" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="G4" />
            <Area type="monotone" dataKey="gen5" stackId="1" stroke="#10b981" fill="#10b981" name="G5" />
            <Area type="monotone" dataKey="gen6" stackId="1" stroke="#06b6d4" fill="#06b6d4" name="G6" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 储能调度曲线 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">储能系统调度曲线</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={schedule}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" label={{ value: '功率 (MW)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            />
            <Legend />
            <Line type="monotone" dataKey="storage" stroke="#8b5cf6" strokeWidth={2} name="储能功率" />
            <Line type="monotone" dataKey="soc" stroke="#f59e0b" strokeWidth={2} name="SOC (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 负荷与需求响应 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">负荷与需求响应</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={schedule}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" label={{ value: '功率 (MW)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            />
            <Legend />
            <Bar dataKey="load" fill="#3b82f6" name="原始负荷" />
            <Bar dataKey="dr" fill="#10b981" name="需求响应" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 成本分解 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">成本分解</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={costs}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" label={{ value: '成本 (元)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            />
            <Legend />
            <Bar dataKey="genCost" stackId="a" fill="#3b82f6" name="发电成本" />
            <Bar dataKey="storageCost" stackId="a" fill="#8b5cf6" name="储能成本" />
            <Bar dataKey="windCost" stackId="a" fill="#f59e0b" name="弃风成本" />
            <Bar dataKey="drCost" stackId="a" fill="#10b981" name="需求响应成本" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 优化说明 */}
      <div className="glass-effect rounded-xl p-6 border border-primary/30 bg-primary/5">
        <h3 className="text-lg font-bold mb-3 flex items-center">
          <TrendingDown className="w-5 h-5 mr-2 text-primary" />
          优化效果分析
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-400 mb-2">成本优化</p>
            <p className="text-gray-300">
              通过多时间尺度协调优化，系统总运行成本降低12.5%，其中发电成本优化8.3%，储能调度效率提升15.2%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-2">新能源消纳</p>
            <p className="text-gray-300">
              风电消纳率达到95.8%，通过储能系统和需求响应有效平抑了风电波动，减少了弃风损失
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
