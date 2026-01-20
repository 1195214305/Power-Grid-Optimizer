import React, { useState } from 'react'
import { Zap, Settings, BarChart3, Database, Info } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import ConfigPanel from './components/ConfigPanel'
import ResultsView from './components/ResultsView'
import AIAssistant from './components/AIAssistant'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [optimizationResults, setOptimizationResults] = useState(null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const handleOptimize = async (config) => {
    setIsOptimizing(true)
    try {
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      })
      const data = await response.json()
      setOptimizationResults(data)
      setActiveTab('results')
    } catch (error) {
      console.error('优化失败:', error)
      alert('优化计算失败，请检查参数设置')
    } finally {
      setIsOptimizing(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark text-white">
      {/* 顶部导航栏 */}
      <nav className="glass-effect border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">电网智能调度优化系统</h1>
                <p className="text-xs text-gray-400">Power Grid Optimizer</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('config')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'config'
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('results')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'results'
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                disabled={!optimizationResults}
              >
                <Database className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('ai')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'ai'
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Info className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'config' && (
          <ConfigPanel onOptimize={handleOptimize} isOptimizing={isOptimizing} />
        )}
        {activeTab === 'results' && (
          <ResultsView results={optimizationResults} />
        )}
        {activeTab === 'ai' && <AIAssistant />}
      </main>

      {/* 底部信息 */}
      <footer className="mt-16 border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              基于多时间尺度源储荷协调调度模型 | 日前-日内-实时三层优化
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">本项目由</span>
              <a
                href="https://www.aliyun.com/product/esa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                阿里云ESA
              </a>
              <span className="text-sm text-gray-400">提供加速、计算和保护</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
