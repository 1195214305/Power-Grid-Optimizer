# Power Grid Optimizer - ESA部署指南

## 项目信息
- **项目名称**: Power Grid Optimizer（电网智能调度优化系统）
- **GitHub仓库**: https://github.com/1195214305/Power-Grid-Optimizer
- **技术栈**: React + Vite + Tailwind CSS + ESA边缘函数

---

## ESA控制台部署步骤

### 1. 登录ESA控制台
访问：https://esa.console.aliyun.com/

### 2. 创建Pages项目
点击"创建函数" → 选择"使用模版创建"

### 3. 配置项目参数

**基础配置**：
- **项目名称**: `power-grid-optimizer`（或自定义）
- **生产分支**: `main`
- **非生产分支构建**: 关闭（可选）

**构建配置**（重要！）：
由于项目已包含 `esa.jsonc` 配置文件，ESA会自动读取配置。但为了确保正确，请手动确认以下参数：

| 配置项 | 值 |
|--------|-----|
| 安装命令 | `cd frontend && npm install` |
| 构建命令 | `cd frontend && npm run build` |
| 根目录 | （留空） |
| 静态资源目录 | `frontend/dist` |
| 函数文件路径 | （留空，使用esa.jsonc配置） |
| Node.js 版本 | `22.x` |

**环境变量**：
- 无需配置（千问API Key由用户在前端设置中配置）

### 4. 连接GitHub仓库
- 选择GitHub账号：`1195214305`
- 选择仓库：`Power-Grid-Optimizer`
- 分支：`main`

### 5. 开始部署
点击"创建"按钮，ESA将自动：
1. 克隆GitHub仓库
2. 安装依赖（npm install）
3. 构建前端（npm run build）
4. 部署静态资源到CDN
5. 部署边缘函数到全球节点

### 6. 等待部署完成
部署通常需要2-5分钟，可以在控制台查看构建日志。

---

## 部署后验证

### 1. 获取访问URL
部署成功后，ESA会分配一个访问地址，格式如：
```
https://power-grid-optimizer.你的域名.er.aliyun-esa.net
```

### 2. 功能测试清单

**前端测试**：
- [ ] 访问首页，查看仪表盘是否正常显示
- [ ] 进入"参数配置"页面，修改发电机组参数
- [ ] 点击"开始优化"按钮，测试优化计算

**边缘函数测试**：
- [ ] 优化计算是否返回结果（测试 `/api/optimize`）
- [ ] 查看"优化结果"页面，图表是否正常显示
- [ ] 进入"AI助手"页面，配置千问API Key
- [ ] 发送测试消息，验证AI对话功能（测试 `/api/chat`）

**移动端测试**：
- [ ] 在手机浏览器打开，检查响应式布局
- [ ] 测试触摸操作和滚动

---

## 常见问题排查

### 问题1：构建失败 - "vite: command not found"
**原因**：依赖安装失败
**解决**：
1. 检查 `frontend/package.json` 是否存在
2. 确认安装命令为 `cd frontend && npm install`
3. 查看构建日志，确认npm install成功执行

### 问题2：页面空白或404
**原因**：静态资源目录配置错误
**解决**：
1. 确认静态资源目录为 `frontend/dist`
2. 检查 `esa.jsonc` 中的 `assets.directory` 配置
3. 本地运行 `cd frontend && npm run build` 验证构建产物

### 问题3：API请求失败
**原因**：边缘函数未正确部署
**解决**：
1. 检查 `functions/index.js` 是否存在
2. 确认 `esa.jsonc` 中的 `entry` 配置为 `./functions/index.js`
3. 查看边缘函数日志，排查错误

### 问题4：AI助手无响应
**原因**：千问API Key未配置或无效
**解决**：
1. 访问 https://dashscope.aliyun.com/ 获取API Key
2. 在系统"AI助手"页面的设置中配置API Key
3. 确认API Key有足够的调用额度

---

## 性能优化建议

### 1. 启用边缘缓存（可选）
在ESA控制台配置缓存规则：
- 静态资源（js/css/图片）：缓存7天
- API响应：根据业务需求配置

### 2. 配置自定义域名（可选）
绑定自己的域名，提升品牌形象

### 3. 监控和日志
- 定期查看边缘函数执行日志
- 监控API调用量和响应时间
- 关注错误率和异常情况

---

## 更新部署

### 方式1：自动部署（推荐）
推送代码到GitHub main分支，ESA自动触发重新部署：
```bash
git add .
git commit -m "更新说明"
git push origin main
```

### 方式2：手动触发
在ESA控制台点击"重新部署"按钮

---

## 技术支持

如遇到问题：
1. 查看ESA控制台的构建日志和边缘函数日志
2. 参考项目README.md文档
3. 在GitHub Issues提交问题：https://github.com/1195214305/Power-Grid-Optimizer/issues

---

## 提交到天池

部署成功后，填写提交文件：
1. 复制ESA分配的访问URL
2. 编辑 `提交文件/Power Grid Optimizer提交文件.txt`
3. 将URL填入【作品访问URL】字段
4. 提交到天池平台

---

祝部署顺利！🚀
