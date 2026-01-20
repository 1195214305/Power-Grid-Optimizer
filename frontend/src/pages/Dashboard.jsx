import React from 'react'
import { Activity, Zap, Battery, Wind, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const stats = [
    {
      icon: Activity,
      label: '系统状态',
      value: '正常运行',
      color: 'from-green-500 to-emerald-500',
      trend: '+2.5%'
    },
    {
      icon: Zap,
      label: '发电机组',
      value: '6台',
      color: 'from-blue-500 to-cyan-500',
      trend: '在线'
    },
    {
      icon: Battery,
      label: '储能容量',
      value: '200 MWh',
      color: 'from-purple-500 to-pink-500',
      trend: 'SOC 50%'
    },
    {
      icon: Wind,
      label: '风电接入',
      value: '2个场站',
      color: 'from-orange-500 to-yellow-500',
      trend: '运行中'
    }
  ]

  return (
    <div className="space-y-8">
      {/* 欢迎区域 */}
      <div className="glass-effect rounded-2xl p-8 border border-white/10">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              电网智能调度优化系统
            </h2>
            <p className="text-gray-400 max-w-2xl">
              基于多时间尺度源储荷协调调度模型，实现日前、日内、实时三层优化调度，
              综合考虑发电机组、储能系统、风电接入和需求响应，最小化系统运行成本。
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">系统在线</span>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glass-effect rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                {stat.trend}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* 功能介绍 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary" />
            核心功能
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></span>
              <div>
                <p className="font-medium">多时间尺度优化</p>
                <p className="text-sm text-gray-400">日前24小时、日内4小时、实时15分钟三层协调</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></span>
              <div>
                <p className="font-medium">源储荷协调</p>
                <p className="text-sm text-gray-400">发电、储能、负荷三方协同优化调度</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></span>
              <div>
                <p className="font-medium">需求响应</p>
                <p className="text-sm text-gray-400">价格型和激励型需求响应机制</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-xl font-bold mb-4">快速开始</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">1</span>
              </div>
              <div>
                <p className="font-medium">配置系统参数</p>
                <p className="text-sm text-gray-400">设置发电机组、储能、负荷等参数</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">2</span>
              </div>
              <div>
                <p className="font-medium">运行优化计算</p>
                <p className="text-sm text-gray-400">边缘函数执行优化算法</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">3</span>
              </div>
              <div>
                <p className="font-medium">查看优化结果</p>
                <p className="text-sm text-gray-400">可视化展示调度方案和成本分析</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ESA边缘计算说明 */}
      <div className="glass-effect rounded-xl p-6 border border-primary/30 bg-primary/5">
        <h3 className="text-xl font-bold mb-3 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-primary" />
          边缘计算优势
        </h3>
        <p className="text-gray-300 mb-4">
          本系统基于阿里云ESA边缘计算平台，将优化算法部署在边缘节点，实现：
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium mb-1">超低延迟</p>
            <p className="text-sm text-gray-400">边缘计算响应时间&lt;50ms</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium mb-1">高可用性</p>
            <p className="text-sm text-gray-400">全球节点分布，99.9%可用</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="font-medium mb-1">数据安全</p>
            <p className="text-sm text-gray-400">边缘处理，数据不出域</p>
          </div>
        </div>
      </div>
    </div>
  )
}
