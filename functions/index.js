/**
 * ESA Pages 边缘函数统一入口
 * 电网智能调度优化系统
 */

import optimizeHandler from './api/optimize.js'
import chatHandler from './api/chat.js'

async function fetch(request) {
  const url = new URL(request.url)
  const path = url.pathname

  // API 路由分发
  if (path === '/api/optimize') {
    return optimizeHandler(request)
  }

  if (path === '/api/chat') {
    return chatHandler(request)
  }

  // 非 API 请求，返回 404 让 ESA 处理静态资源
  return new Response(null, { status: 404 })
}

export default { fetch }
