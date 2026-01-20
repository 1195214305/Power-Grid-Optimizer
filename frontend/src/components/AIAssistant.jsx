import React, { useState } from 'react'
import { MessageCircle, Send, Sparkles, Settings } from 'lucide-react'

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '你好！我是电网调度AI助手，可以帮你解答关于电力系统优化调度的问题。你可以询问：\n\n1. 优化算法原理\n2. 参数设置建议\n3. 结果分析解读\n4. 系统使用指导\n\n请问有什么可以帮助你的？'
    }
  ])
  const [input, setInput] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    if (!apiKey) {
      alert('请先在设置中配置千问API Key')
      setShowSettings(true)
      return
    }

    const userMessage = { role: 'user', content: input }
    setMessages([...messages, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          apiKey
        })
      })

      const data = await response.json()
      setMessages([...messages, userMessage, { role: 'assistant', content: data.reply }])
    } catch (error) {
      console.error('AI对话失败:', error)
      setMessages([
        ...messages,
        userMessage,
        { role: 'assistant', content: '抱歉，AI服务暂时不可用，请稍后再试。' }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center">
          <Sparkles className="w-6 h-6 mr-2 text-primary" />
          AI智能助手
        </h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all flex items-center space-x-2"
        >
          <Settings className="w-4 h-4" />
          <span>设置</span>
        </button>
      </div>

      {/* API Key设置 */}
      {showSettings && (
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold mb-4">千问API配置</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="请输入你的千问API Key"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
              />
              <p className="text-xs text-gray-500 mt-2">
                获取API Key: <a href="https://dashscope.aliyun.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">阿里云百炼平台</a>
              </p>
            </div>
            <button
              onClick={() => {
                localStorage.setItem('qwen_api_key', apiKey)
                setShowSettings(false)
                alert('API Key已保存')
              }}
              className="px-6 py-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-lg transition-all"
            >
              保存配置
            </button>
          </div>
        </div>
      )}

      {/* 对话区域 */}
      <div className="glass-effect rounded-xl border border-white/10 flex flex-col" style={{ height: '600px' }}>
        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 输入框 */}
        <div className="border-t border-white/10 p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入你的问题..."
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="px-6 py-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-lg transition-all flex items-center space-x-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>发送</span>
            </button>
          </div>
        </div>
      </div>

      {/* 快捷问题 */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold mb-4">常见问题</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            '什么是多时间尺度优化？',
            '如何设置储能系统参数？',
            '需求响应如何工作？',
            '如何解读优化结果？'
          ].map((question, index) => (
            <button
              key={index}
              onClick={() => setInput(question)}
              className="text-left px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-sm"
            >
              <MessageCircle className="w-4 h-4 inline mr-2 text-primary" />
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
