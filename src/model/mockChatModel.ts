import type {
  Conversation, Message, MessageBlock,
  ReasoningData, ExecutionPlanData, CommandData,
  FileOperationData, MediaData, MemoryData,
  ChoiceData, SkillData, McpData, SearchData,
  VisionData, ServerStatusData, InterruptData,
  DiffLine, SkillFile, SearchResult,
} from './types'
import type { ChatModel } from './chatModel'

let genId = (() => { let n = 0; return () => `m${++n}` })()

// ─── Conversation 1: 日志分析 ──────────────────────────
const conv1: Conversation = {
  id: 'c1', title: '分析项目日志并生成报告', createdAt: new Date(),
  messages: [
    { id: genId(), role: 'user', content: '帮我分析一下 /var/log/app 下的日志文件，找出最近的错误，然后生成一份分析报告', timestamp: '10:23' },
    { id: genId(), role: 'assistant', timestamp: '10:23', blocks: [
      { type: 'reasoning', data: { thoughts: ['用户需要分析日志文件，这是一个多步骤任务','首先需要列出 /var/log/app 目录下的文件','然后读取最近的日志内容','分析错误模式和频率','最后生成一份结构化的报告'], durationMs: 320 } as ReasoningData },
      { type: 'execution_plan', data: { title: '日志分析与报告生成', totalDurationMs: 2340, steps: [
        { id: 's1', title: '列出日志目录', status: 'completed', durationMs: 45 },
        { id: 's2', title: '读取最近24h日志', status: 'completed', durationMs: 120 },
        { id: 's3', title: '分析错误模式', status: 'running' },
        { id: 's4', title: '生成分析报告', status: 'pending' },
        { id: 's5', title: '写入报告文件', status: 'pending' },
      ]} as ExecutionPlanData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '10:23', blocks: [
      { type: 'command', data: { command: 'ls -lah /var/log/app/ | head -20', status: 'success', output: 'total 1.2G\ndrwxr-xr-x 2 root root 4.0K Apr 21 08:00 .\n-rw-r--r-- 1 root root  45M Apr 21 10:20 error.log\n-rw-r--r-- 1 root root 120M Apr 21 10:00 access.log', exitCode: 0, durationMs: 45 } as CommandData },
      { type: 'command', data: { command: 'tail -n 500 /var/log/app/error.log | grep -E "ERROR|FATAL|WARN" | wc -l', status: 'success', output: '137', exitCode: 0, durationMs: 80 } as CommandData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '10:24', blocks: [
      { type: 'command', data: { command: 'grep -oP \'(?<=ERROR\\s).*(?=#)\' /var/log/app/error.log | sort | uniq -c | sort -rn | head -10', status: 'failed', error: 'grep: Invalid regular expression', exitCode: 2, durationMs: 15, allowInterrupt: true } as CommandData },
      { type: 'command', data: { command: 'grep "ERROR" /var/log/app/error.log | awk -F"|" \'{print $3}\' | sed \'s/^ *//\' | sort | uniq -c | sort -rn | head -10', status: 'success', output: '     42 Connection timeout to database\n     28 Invalid API key provided\n     18 Rate limit exceeded\n     15 Failed to parse JSON payload\n     12 Disk space warning\n      8 Memory allocation failed\n      6 SSL certificate expired\n      4 Worker process crashed', exitCode: 0, durationMs: 120 } as CommandData },
    ]},
    { id: genId(), role: 'assistant', content: '分析完成。我发现了日志中的主要问题模式，现在为你生成报告文件。', timestamp: '10:24', blocks: [
      { type: 'execution_plan', data: { title: '日志分析与报告生成', totalDurationMs: 2340, steps: [
        { id: 's1', title: '列出日志目录', status: 'completed', durationMs: 45 },
        { id: 's2', title: '读取最近24h日志', status: 'completed', durationMs: 120 },
        { id: 's3', title: '分析错误模式', status: 'completed', durationMs: 890 },
        { id: 's4', title: '生成分析报告', status: 'completed', durationMs: 230 },
        { id: 's5', title: '写入报告文件', status: 'completed', durationMs: 56 },
      ]} as ExecutionPlanData },
      { type: 'file_operation', data: { operation: 'write', path: '/reports/log_analysis_2026-04-21.md', status: 'success', size: '3.2 KB', content: `# 日志分析报告 - 2026-04-21\n\n## 概述\n分析时间范围: 最近 24 小时\n总错误数: 137\n\n## 主要问题\n1. 数据库连接超时 (42 次)\n2. API 密钥无效 (28 次)\n3. 限流触发 (18 次)` } as FileOperationData },
    ]},
    { id: genId(), role: 'user', content: '能把报告发到我的邮箱吗？', timestamp: '10:25' },
    { id: genId(), role: 'assistant', content: '', timestamp: '10:25', blocks: [
      { type: 'choice', data: { question: '请选择发送方式：', options: ['发送到默认邮箱', '发送到其他邮箱', '复制为链接分享', '下载文件'] } as ChoiceData },
    ]},
  ],
}

// ─── Conversation 2: 代码重构 ──────────────────────────
const conv2: Conversation = {
  id: 'c2', title: '重构用户认证模块', createdAt: new Date(Date.now() - 3600000),
  messages: [
    { id: genId(), role: 'user', content: '帮我把 auth.js 里的回调地狱改成 async/await，然后加上输入校验', timestamp: '09:15' },
    { id: genId(), role: 'assistant', timestamp: '09:15', blocks: [
      { type: 'skill', data: { name: 'code_read_file', action: 'read', status: 'success', latencyMs: 120 } as SkillData },
    ]},
    { id: genId(), role: 'assistant', content: '我已经读取了 auth.js，现在进行重构。以下是变更：', timestamp: '09:16', blocks: [
      { type: 'skill', data: { name: 'code_write_files', action: 'write', status: 'success', latencyMs: 450, files: [
        { path: 'src/auth.js', additions: 18, deletions: 14, lines: [
          { type: 'del', oldLine: 1, newLine: 1, content: 'function login(req, res) {' },
          { type: 'add', oldLine: 2, newLine: 2, content: 'const loginSchema = z.object({' },
          { type: 'add', oldLine: 3, newLine: 3, content: '  email: z.string().email(),' },
          { type: 'add', oldLine: 4, newLine: 4, content: '  password: z.string().min(6)' },
          { type: 'add', oldLine: 5, newLine: 5, content: '});' },
          { type: 'neutral', oldLine: 6, newLine: 6, content: '' },
          { type: 'add', oldLine: 7, newLine: 7, content: 'async function login(req, res) {' },
          { type: 'add', oldLine: 8, newLine: 8, content: '  try {' },
          { type: 'add', oldLine: 9, newLine: 9, content: '    const { email, password } = loginSchema.parse(req.body);' },
          { type: 'del', oldLine: 10, newLine: 10, content: '  db.findUser(req.body.email, function(err, user) {' },
          { type: 'add', oldLine: 11, newLine: 11, content: '    const user = await db.findUser(email);' },
          { type: 'del', oldLine: 15, newLine: 15, content: '    bcrypt.compare(req.body.password, user.password, function(err, match) {' },
          { type: 'add', oldLine: 16, newLine: 16, content: '    const match = await bcrypt.compare(password, user.password);' },
          { type: 'del', oldLine: 20, newLine: 20, content: '    jwt.sign({ id: user.id }, SECRET, function(err, token) {' },
          { type: 'add', oldLine: 21, newLine: 21, content: '    const token = jwt.sign({ id: user.id }, SECRET);' },
          { type: 'add', oldLine: 24, newLine: 24, content: '  } catch (err) {' },
          { type: 'add', oldLine: 25, newLine: 25, content: '    res.status(400).json({ error: err.message });' },
          { type: 'add', oldLine: 26, newLine: 26, content: '  }' },
        ] as DiffLine[] },
      ] as SkillFile[] } as SkillData },
    ]},
    { id: genId(), role: 'assistant', content: '重构完成！我还更新了相关测试文件。', timestamp: '09:17', blocks: [
      { type: 'file_operation', data: { operation: 'write', path: 'src/auth.js', status: 'success', size: '5.1 KB', content: `const loginSchema = z.object({\n  email: z.string().email(),\n  password: z.string().min(6)\n});\n\nasync function login(req, res) {\n  try {\n    const { email, password } = loginSchema.parse(req.body);\n    const user = await db.findUser(email);\n    const match = await bcrypt.compare(password, user.password);\n    const token = jwt.sign({ id: user.id }, SECRET);\n    res.json({ token });\n  } catch (err) {\n    res.status(400).json({ error: err.message });\n  }\n}` } as FileOperationData },
      { type: 'file_operation', data: { operation: 'write', path: 'tests/auth.test.js', status: 'success', size: '2.3 KB' } as FileOperationData },
      { type: 'mcp', data: { name: 'code_format', params: { path: 'src/auth.js', formatter: 'prettier' }, status: 'success', latencyMs: 85 } as McpData },
    ]},
    { id: genId(), role: 'user', content: '好的，这个改动看起来不错。帮我提交代码吧', timestamp: '09:18' },
    { id: genId(), role: 'assistant', content: '', timestamp: '09:18', blocks: [
      { type: 'command', data: { command: 'git add src/auth.js tests/auth.test.js && git commit -m "refactor(auth): convert callbacks to async/await + add input validation"', status: 'success', output: '[main 3a7f2e1] refactor(auth): convert callbacks to async/await + add input validation\n 2 files changed, 32 insertions(+), 28 deletions(-)', exitCode: 0, durationMs: 340 } as CommandData },
      { type: 'memory', data: { entries: [
        { id: 'mem1', content: '用户偏好：使用 async/await 替代回调', action: 'added', timestamp: '09:16' },
        { id: 'mem2', content: '项目使用 Zod 做输入校验', action: 'added', timestamp: '09:16' },
      ], windowSize: 20, usedTokens: 1847, maxTokens: 8192 } as MemoryData },
    ]},
  ],
}

// ─── Conversation 3: 部署 ──────────────────────────────
const conv3: Conversation = {
  id: 'c3', title: '部署服务到生产环境', createdAt: new Date(Date.now() - 7200000),
  messages: [
    { id: genId(), role: 'user', content: '部署最新的 main 分支到生产环境', timestamp: '08:30' },
    { id: genId(), role: 'assistant', content: '开始部署流程...', timestamp: '08:30', blocks: [
      { type: 'execution_plan', data: { title: '生产环境部署', totalDurationMs: 234000, steps: [
        { id: 'd1', title: '拉取最新代码', status: 'completed', durationMs: 2340 },
        { id: 'd2', title: '运行测试套件', status: 'completed', durationMs: 45000 },
        { id: 'd3', title: '构建 Docker 镜像', status: 'running' },
        { id: 'd4', title: '推送镜像到仓库', status: 'pending' },
        { id: 'd5', title: '更新 K8s 部署', status: 'pending' },
        { id: 'd6', title: '健康检查', status: 'pending' },
      ]} as ExecutionPlanData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '08:31', blocks: [
      { type: 'command', data: { command: 'docker build -t myapp:v2.4.1 .', status: 'running', output: 'Step 1/12 : FROM node:20-alpine\n ---> 4a3c4c4c4c4c\nStep 2/12 : WORKDIR /app\nStep 3/12 : COPY package*.json ./\n ---> Using cache\nStep 4/12 : RUN npm ci --only=production', allowInterrupt: true, allowBackground: true } as CommandData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '08:32', blocks: [
      { type: 'server_status', data: { type: 'disconnected', message: '与服务器连接断开', timestamp: '08:32:15' } as ServerStatusData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '08:32', blocks: [
      { type: 'server_status', data: { type: 'reconnecting', message: '正在重新连接...', timestamp: '08:32:16', retryCount: 1 } as ServerStatusData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '08:33', blocks: [
      { type: 'server_status', data: { type: 'connected', message: '连接已恢复', timestamp: '08:33:02' } as ServerStatusData },
    ]},
    { id: genId(), role: 'assistant', content: '连接已恢复，继续执行部署...', timestamp: '08:33', blocks: [
      { type: 'command', data: { command: 'docker build -t myapp:v2.4.1 .', status: 'success', output: 'Successfully built 9e8d7f6a5b4c\nSuccessfully tagged myapp:v2.4.1', exitCode: 0, durationMs: 120000 } as CommandData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '08:34', blocks: [
      { type: 'server_status', data: { type: 'api_error', message: 'LLM API 调用超时', timestamp: '08:34:10', errorCode: 'ETIMEDOUT' } as ServerStatusData },
    ]},
    { id: genId(), role: 'assistant', content: 'API 出现临时问题，正在重试部署步骤...', timestamp: '08:34', blocks: [
      { type: 'command', data: { command: 'kubectl set image deployment/myapp app=myapp:v2.4.1', status: 'success', output: 'deployment.apps/myapp image updated', exitCode: 0, durationMs: 8000 } as CommandData },
      { type: 'execution_plan', data: { title: '生产环境部署', totalDurationMs: 234000, steps: [
        { id: 'd1', title: '拉取最新代码', status: 'completed', durationMs: 2340 },
        { id: 'd2', title: '运行测试套件', status: 'completed', durationMs: 45000 },
        { id: 'd3', title: '构建 Docker 镜像', status: 'completed', durationMs: 120000 },
        { id: 'd4', title: '推送镜像到仓库', status: 'completed', durationMs: 56000 },
        { id: 'd5', title: '更新 K8s 部署', status: 'completed', durationMs: 8000 },
        { id: 'd6', title: '健康检查', status: 'completed', durationMs: 12000 },
      ]} as ExecutionPlanData },
    ]},
  ],
}

// ─── Conversation 4: 设计稿分析 ────────────────────────
const conv4: Conversation = {
  id: 'c4', title: '分析UI设计稿并搜索参考', createdAt: new Date(Date.now() - 86400000),
  messages: [
    { id: genId(), role: 'user', content: '分析一下我上传的设计稿，然后找一些类似的参考案例', timestamp: '昨天 16:20' },
    { id: genId(), role: 'user', content: '', timestamp: '昨天 16:20', blocks: [
      { type: 'media', data: { items: [{ type: 'image', name: 'dashboard_mockup.png', size: '2.4 MB', mimeType: 'image/png' }] } as MediaData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '昨天 16:21', blocks: [
      { type: 'vision', data: { imageName: 'dashboard_mockup.png', description: '深色主题 Dashboard，包含侧边栏导航、数据卡片、折线图、饼图、表格。整体采用现代极简风格，主色调为深蓝灰。', status: 'success', latencyMs: 2340 } as VisionData },
      { type: 'search', data: { query: 'dark theme dashboard UI design', status: 'success', latencyMs: 1890, results: [
        { title: 'Analytics Dashboard UI Kit', url: 'https://dribbble.com/shots/12345', snippet: 'Modern dark analytics dashboard with data visualization' },
        { title: 'Admin Dashboard Template', url: 'https://behance.net/gallery/67890', snippet: 'Complete admin panel with charts and tables' },
        { title: 'SaaS Dashboard Design', url: 'https://dribbble.com/shots/23456', snippet: 'Clean SaaS dashboard with sidebar navigation' },
      ] as SearchResult[]} as SearchData },
    ]},
    { id: genId(), role: 'assistant', content: '已分析完成！这是一张深色主题的 Dashboard 设计稿。以下是我找到的参考案例：', timestamp: '昨天 16:22', blocks: [
      { type: 'media', data: { items: [
        { type: 'image', name: 'reference_01.png', size: '1.1 MB', mimeType: 'image/png' },
        { type: 'image', name: 'reference_02.png', size: '890 KB', mimeType: 'image/png' },
        { type: 'file', name: 'design_inspiration_collection.pdf', size: '5.6 MB', mimeType: 'application/pdf' },
      ] } as MediaData },
    ]},
    { id: genId(), role: 'user', content: '等等，不用找参考了，直接帮我写前端代码实现这个设计稿', timestamp: '昨天 16:23' },
    { id: genId(), role: 'assistant', timestamp: '昨天 16:23', blocks: [
      { type: 'interrupt', data: { message: '用户打断了搜索流程，切换任务为前端代码实现', interruptedAt: '16:23:05', byUser: 'user' } as InterruptData },
    ]},
    { id: genId(), role: 'assistant', content: '好的，我停止搜索参考，直接开始写代码实现这个 Dashboard。', timestamp: '昨天 16:23', blocks: [
      { type: 'reasoning', data: { thoughts: ['用户打断了之前的搜索任务','需要基于设计稿实现 Dashboard 组件','包含：Sidebar、Header、StatsCards、Charts、DataTable'], durationMs: 560 } as ReasoningData },
      { type: 'execution_plan', data: { title: 'Dashboard 前端实现', totalDurationMs: 2400, steps: [
        { id: 'c1', title: '创建项目结构', status: 'completed', durationMs: 120 },
        { id: 'c2', title: '实现 Sidebar', status: 'completed', durationMs: 890 },
        { id: 'c3', title: '实现 StatsCards', status: 'completed', durationMs: 450 },
        { id: 'c4', title: '实现 Charts', status: 'completed', durationMs: 560 },
        { id: 'c5', title: '实现 DataTable', status: 'completed', durationMs: 380 },
      ]} as ExecutionPlanData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '昨天 16:24', blocks: [
      { type: 'mcp', data: { name: 'recharts_chart', params: { type: 'line', data: 'mock_sales_data', theme: 'dark' }, status: 'success', latencyMs: 450 } as McpData },
    ]},
    { id: genId(), role: 'user', content: '图表不用 recharts，用 chart.js 代替', timestamp: '昨天 16:24' },
    { id: genId(), role: 'assistant', timestamp: '昨天 16:25', blocks: [
      { type: 'interrupt', data: { message: '用户要求更换图表库：recharts → chart.js', interruptedAt: '16:25:12', byUser: 'user' } as InterruptData },
      { type: 'mcp', data: { name: 'chartjs_line', params: { type: 'line', data: 'mock_sales_data', theme: 'dark' }, status: 'success', latencyMs: 320 } as McpData },
    ]},
    { id: genId(), role: 'assistant', content: '已切换为 Chart.js。Dashboard 实现完成！', timestamp: '昨天 16:26', blocks: [
      { type: 'skill', data: { name: 'code_write_files', action: 'write', status: 'success', latencyMs: 560, files: [
        { path: 'src/components/Dashboard.tsx', additions: 156, deletions: 0, lines: [
          { type: 'add', oldLine: 0, newLine: 1, content: 'import React from "react";' },
          { type: 'add', oldLine: 0, newLine: 2, content: 'import { Sidebar } from "./Sidebar";' },
          { type: 'add', oldLine: 0, newLine: 3, content: 'import { StatsCards } from "./StatsCards";' },
          { type: 'add', oldLine: 0, newLine: 7, content: 'export function Dashboard() {' },
          { type: 'add', oldLine: 0, newLine: 9, content: '    <div className="flex h-screen bg-[#0A0A0A]">' },
          { type: 'add', oldLine: 0, newLine: 14, content: '          <LineChart />' },
          { type: 'add', oldLine: 0, newLine: 15, content: '          <PieChart />' },
        ] as DiffLine[] },
        { path: 'src/components/Sidebar.tsx', additions: 48, deletions: 0, lines: [
          { type: 'add', oldLine: 0, newLine: 1, content: 'export function Sidebar() {' },
          { type: 'add', oldLine: 0, newLine: 3, content: '    <aside className="w-64 bg-[#111]">' },
          { type: 'add', oldLine: 0, newLine: 7, content: '}' },
        ] as DiffLine[] },
      ] as SkillFile[] } as SkillData },
      { type: 'media', data: { items: [
        { type: 'image', name: 'dashboard_preview_1.png', size: '1.8 MB', mimeType: 'image/png' },
        { type: 'image', name: 'dashboard_preview_2.png', size: '1.2 MB', mimeType: 'image/png' },
        { type: 'image', name: 'dashboard_preview_3.png', size: '950 KB', mimeType: 'image/png' },
      ] } as MediaData },
      { type: 'memory', data: { entries: [
        { id: 'mem3', content: '用户偏好 chart.js 而非 recharts', action: 'added', timestamp: '16:25' },
        { id: 'mem4', content: '项目技术栈：React + Tailwind + Chart.js', action: 'added', timestamp: '16:25' },
      ], windowSize: 20, usedTokens: 3421, maxTokens: 8192 } as MemoryData },
    ]},
  ],
}

// ─── Conversation 5: 语音 + 文档 ────────────────────────
const conv5: Conversation = {
  id: 'c5', title: '生成项目文档和语音说明', createdAt: new Date(Date.now() - 172800000),
  messages: [
    { id: genId(), role: 'user', content: '给我生成一份 API 文档，同时生成一个语音版的说明', timestamp: '前天 14:00' },
    { id: genId(), role: 'assistant', content: '', timestamp: '前天 14:00', blocks: [
      { type: 'execution_plan', data: { title: '生成 API 文档和语音说明', totalDurationMs: 46560, steps: [
        { id: 'a1', title: '扫描 API 路由', status: 'completed', durationMs: 560 },
        { id: 'a2', title: '生成 Markdown 文档', status: 'completed', durationMs: 1200 },
        { id: 'a3', title: '生成语音文件（TTS）', status: 'completed', durationMs: 45000 },
      ]} as ExecutionPlanData },
    ]},
    { id: genId(), role: 'assistant', content: '文档生成完成！以下是 API 文档和语音说明。', timestamp: '前天 14:03', blocks: [
      { type: 'media', data: { items: [], tts: [{ durationSec: 12 }, { durationSec: 18 }] } as MediaData },
      { type: 'file_operation', data: { operation: 'write', path: 'docs/api.md', status: 'success', size: '12.4 KB', content: `# API 文档\n\n## /api/v1/users\n- GET: 获取用户列表\n- POST: 创建用户\n\n## /api/v1/auth\n- POST /login: 用户登录\n- POST /logout: 用户登出` } as FileOperationData },
    ]},
  ],
}

// ─── Conversation 6: 数据库排查 ────────────────────────
const conv6: Conversation = {
  id: 'c6', title: '排查数据库连接问题', createdAt: new Date(Date.now() - 259200000),
  messages: [
    { id: genId(), role: 'user', content: '数据库连不上了，帮我看看配置文件', timestamp: '4月19日 11:00' },
    { id: genId(), role: 'assistant', timestamp: '4月19日 11:00', blocks: [
      { type: 'skill', data: { name: 'read_config', action: 'read', status: 'failed', error: '文件不存在: config/database.yml', latencyMs: 45 } as SkillData },
    ]},
    { id: genId(), role: 'assistant', timestamp: '4月19日 11:01', blocks: [
      { type: 'skill', data: { name: 'find_config_files', action: 'read', status: 'success', latencyMs: 120 } as SkillData },
      { type: 'file_operation', data: { operation: 'read', path: '.env', status: 'success', size: '456 B', content: `DATABASE_URL=postgresql://user:pass@localhost:5432/mydb\nREDIS_URL=redis://localhost:6379\nJWT_SECRET=xxx` } as FileOperationData },
    ]},
    { id: genId(), role: 'assistant', content: '找到了 .env 文件。让我检查数据库连接状态：', timestamp: '4月19日 11:01', blocks: [
      { type: 'command', data: { command: 'psql $DATABASE_URL -c "SELECT 1;"', status: 'failed', error: 'psql: connection to server failed: Connection refused', exitCode: 2, durationMs: 2000 } as CommandData },
      { type: 'command', data: { command: 'pg_isready -h localhost -p 5432', status: 'failed', output: 'localhost:5432 - no response', exitCode: 2, durationMs: 300 } as CommandData },
      { type: 'command', data: { command: 'sudo systemctl status postgresql', status: 'success', output: '\u25cb postgresql.service\n     Active: inactive (dead)', exitCode: 3, durationMs: 500 } as CommandData },
    ]},
    { id: genId(), role: 'assistant', content: '找到问题了！PostgreSQL 服务已停止。我来启动它：', timestamp: '4月19日 11:02', blocks: [
      { type: 'command', data: { command: 'sudo systemctl start postgresql && pg_isready -h localhost -p 5432', status: 'success', output: 'localhost:5432 - accepting connections', exitCode: 0, durationMs: 3200 } as CommandData },
      { type: 'command', data: { command: 'psql $DATABASE_URL -c "SELECT version();"', status: 'success', output: 'PostgreSQL 16.2 on x86_64-pc-linux-gnu...', exitCode: 0, durationMs: 150 } as CommandData },
      { type: 'choice', data: { question: '需要我设置 PostgreSQL 开机自启吗？', options: ['是的，设置自启', '不用，手动管理就好'] } as ChoiceData },
    ]},
  ],
}

// ─── MockChatModel Class ─────────────────────────────────

export class MockChatModel implements ChatModel {
  private conversations: Conversation[] = [conv1, conv2, conv3, conv4, conv5, conv6]

  async getConversations(): Promise<Conversation[]> {
    return this.conversations
  }

  async getConversation(id: string): Promise<Conversation | undefined> {
    return this.conversations.find(c => c.id === id)
  }

  async createConversation(): Promise<Conversation> {
    const conv: Conversation = {
      id: `c${Date.now()}`,
      title: '新对话',
      messages: [],
      createdAt: new Date(),
    }
    this.conversations.unshift(conv)
    return conv
  }

  async deleteConversation(id: string): Promise<void> {
    this.conversations = this.conversations.filter(c => c.id !== id)
  }

  async *sendMessage(convId: string, content: string): AsyncGenerator<Message> {
    const conv = this.conversations.find(c => c.id === convId)
    if (!conv) return

    // Add user message
    const userMsg: Message = {
      id: genId(),
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    }
    conv.messages.push(userMsg)

    // Simulate streaming response
    const responses = [
      '收到，我正在处理你的请求...',
      '明白了，让我来帮你完成这个任务。',
      '好的，我来看看怎么处理这个。',
    ]
    const text = responses[Math.floor(Math.random() * responses.length)]
    const aiMsg: Message = { id: genId(), role: 'assistant', content: '', timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }
    conv.messages.push(aiMsg)

    for (const char of text) {
      await new Promise(r => setTimeout(r, 8 + Math.random() * 12))
      aiMsg.content += char
      yield { ...aiMsg }
    }
  }

  async interrupt(): Promise<void> {
    // no-op for mock
  }
}
