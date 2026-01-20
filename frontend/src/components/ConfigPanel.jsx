import React, { useState } from 'react'
import { Play, RotateCcw, Save } from 'lucide-react'

export default function ConfigPanel({ onOptimize, isOptimizing }) {
  const [config, setConfig] = useState({
    // 发电机组参数
    generators: [
      { id: 1, pmax: 150, pmin: 50, cost_a: 0.0375, cost_b: 20, cost_c: 372.5 },
      { id: 2, pmax: 60, pmin: 20, cost_a: 0.175, cost_b: 17.5, cost_c: 352.3 },
      { id: 3, pmax: 60, pmin: 15, cost_a: 0.625, cost_b: 10, cost_c: 316.5 },
      { id: 4, pmax: 50, pmin: 10, cost_a: 0.0834, cost_b: 32.5, cost_c: 329.2 },
      { id: 5, pmax: 40, pmin: 10, cost_a: 0.25, cost_b: 30, cost_c: 276.4 },
      { id: 6, pmax: 45, pmin: 12, cost_a: 0.25, cost_b: 30, cost_c: 232.2 }
    ],
    // 储能参数
    storage: {
      capacity: 200,
      soc_min: 0.1,
      soc_max: 0.9,
      soc_init: 0.5,
      p_charge_max: 50,
      p_discharge_max: 50,
      efficiency: 0.95
    },
    // 需求响应参数
    demandResponse: {
      pdr_max_ratio: 0.1,
      idr_max_ratio: 0.05,
      cost_pdr: 100,
      cost_idr_b: 125,
      cost_idr_c: 150
    },
    // 时间参数
    timeHorizon: 24,
    timeStep: 1
  })

  const handleGeneratorChange = (index, field, value) => {
    const newGenerators = [...config.generators]
    newGenerators[index][field] = parseFloat(value)
    setConfig({ ...config, generators: newGenerators })
  }

  const handleStorageChange = (field, value) => {
    setConfig({
      ...config,
      storage: { ...config.storage, [field]: parseFloat(value) }
    })
  }

  const handleReset = () => {
    window.location.reload()
  }

  const handleSubmit = () => {
    onOptimize(config)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">系统参数配置</h2>
        <div className="flex space-x-3">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all flex items-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>重置</span>
          </button>
          <button
            onClick={handleSubmit}
            disabled={isOptimizing}
            className="px-6 py-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-lg transition-all flex items-center space-x-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>{isOptimizing ? '优化中...' : '开始优化'}</span>
          </button>
        </div>
      </div>

      {/* 发电机组配置 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">发电机组参数</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 px-3">机组</th>
                <th className="text-left py-2 px-3">最大功率(MW)</th>
                <th className="text-left py-2 px-3">最小功率(MW)</th>
                <th className="text-left py-2 px-3">成本系数a</th>
                <th className="text-left py-2 px-3">成本系数b</th>
                <th className="text-left py-2 px-3">成本系数c</th>
              </tr>
            </thead>
            <tbody>
              {config.generators.map((gen, index) => (
                <tr key={gen.id} className="border-b border-white/5">
                  <td className="py-3 px-3">G{gen.id}</td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      value={gen.pmax}
                      onChange={(e) => handleGeneratorChange(index, 'pmax', e.target.value)}
                      className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      value={gen.pmin}
                      onChange={(e) => handleGeneratorChange(index, 'pmin', e.target.value)}
                      className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      step="0.001"
                      value={gen.cost_a}
                      onChange={(e) => handleGeneratorChange(index, 'cost_a', e.target.value)}
                      className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      value={gen.cost_b}
                      onChange={(e) => handleGeneratorChange(index, 'cost_b', e.target.value)}
                      className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-primary"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      value={gen.cost_c}
                      onChange={(e) => handleGeneratorChange(index, 'cost_c', e.target.value)}
                      className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-primary"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 储能系统配置 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">储能系统参数</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">容量 (MWh)</label>
            <input
              type="number"
              value={config.storage.capacity}
              onChange={(e) => handleStorageChange('capacity', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">最小SOC</label>
            <input
              type="number"
              step="0.1"
              value={config.storage.soc_min}
              onChange={(e) => handleStorageChange('soc_min', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">最大SOC</label>
            <input
              type="number"
              step="0.1"
              value={config.storage.soc_max}
              onChange={(e) => handleStorageChange('soc_max', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">初始SOC</label>
            <input
              type="number"
              step="0.1"
              value={config.storage.soc_init}
              onChange={(e) => handleStorageChange('soc_init', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">最大充电功率 (MW)</label>
            <input
              type="number"
              value={config.storage.p_charge_max}
              onChange={(e) => handleStorageChange('p_charge_max', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">最大放电功率 (MW)</label>
            <input
              type="number"
              value={config.storage.p_discharge_max}
              onChange={(e) => handleStorageChange('p_discharge_max', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* 优化说明 */}
      <div className="glass-effect rounded-xl p-6 border border-primary/30 bg-primary/5">
        <h3 className="text-lg font-bold mb-2">优化目标</h3>
        <p className="text-gray-300 text-sm">
          最小化系统总运行成本 = 发电成本 + 储能运行成本 + 风电弃风成本 + 需求响应成本 + 负荷削减成本
        </p>
      </div>
    </div>
  )
}
