<div align="center">
  <img src="logo.svg" width="80" height="80" alt="Agentia-UI Logo" />
  <h1>Agentia-UI</h1>
  <p>通用 AI Agent 对话界面框架。支持思考过程、执行计划、命令运行、文件操作、
  视觉分析、语音播报等 Agent 交互能力的可视化呈现。</p>
</div>

**技术栈**：Svelte 5 (Runes) + TypeScript + Vite + Tailwind CSS

**线上演示**：https://pldmmngqkzn7q.ok.kimi.link

---

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 构建后预览
npm run preview

# 类型检查
npm run check
```

---

## 目录结构

```
src/
├── model/                   ← 数据层：类型定义 + Model 接口
│   ├── types.ts             ← 全部类型定义（Message, Block, Conversation 等）
│   ├── chatModel.ts         ← ChatModel 接口（生产环境实现此接口）
│   ├── mockChatModel.ts     ← Mock 实现（含 6 个完整对话场景）
│   └── DESIGN.md            ← 数据层设计文档
│
├── lib/
│   ├── stores/              ← Svelte 5 Runes Store
│   │   ├── chatStore.svelte.ts
│   │   └── ttsStore.svelte.ts
│   ├── blocks/              ← Block 组件（Agent 交互可视化）
│   │   ├── BlockRenderer.svelte
│   │   ├── Reasoning.svelte      ← 思考过程
│   │   ├── ExecutionPlan.svelte  ← 执行计划
│   │   ├── Command.svelte        ← 命令执行
│   │   ├── FileOperation.svelte  ← 文件操作
│   │   ├── Media.svelte          ← 媒体（图片/文件）
│   │   ├── Memory.svelte         ← 记忆管理
│   │   ├── Choice.svelte         ← 选项提问
│   │   ├── Skill.svelte          ← Skill 调用
│   │   ├── Mcp.svelte            ← MCP 调用
│   │   ├── Search.svelte         ← 搜索记录
│   │   ├── Vision.svelte         ← 视觉分析
│   │   ├── ServerStatus.svelte   ← 服务器状态
│   │   ├── CodeDiff.svelte       ← 代码 Diff
│   │   ├── Interrupt.svelte      ← 中断记录
│   │   ├── ToolCall.svelte       ← 工具调用
│   │   └── FileDiff.svelte       ← 文件级 Diff 展示
│   ├── chat/                ← 对话核心组件
│   │   ├── ChatMessage.svelte    ← 消息渲染（含 TTS 高亮）
│   │   ├── ChatInput.svelte      ← 输入框（语音/文件/快捷指令）
│   │   └── WelcomeScreen.svelte  ← 欢迎页
│   ├── sidebar/
│   │   └── Sidebar.svelte        ← 对话列表侧边栏
│   ├── shell/
│   │   └── TopBar.svelte         ← 顶部栏（模型切换）
│   └── DESIGN.md            ← 组件层设计文档
│
├── App.svelte               ← 根布局
├── app.css                  ← CSS 变量系统（唯一颜色来源）
└── main.ts                  ← 入口
```

---

## 生产环境对接

只需替换 `src/model/chatModel.ts` 中的 `createChatModel()` 工厂，或修改
`chatStore.svelte.ts` 中的 `private model` 注入点：

```typescript
// chatStore.svelte.ts
private model = new YourApiChatModel()
```

你的 `YourApiChatModel` 需实现 `ChatModel` 接口，核心方法：

- `getConversations()` — 获取对话列表
- `sendMessage(convId, content)` — 返回 `AsyncGenerator<Message>` 用于流式输出
- `interrupt()` — 中断当前生成

UI 层、Block 组件、Store 逻辑完全不需要改动。

---

## Tailwind CSS v4

**所有样式通过 Tailwind + `@apply` 管理**。颜色定义在 `app.css` 的 `@theme` 块中。

```css
/* app.css 中定义的颜色 */
--color-bg: #0e0e10;
--color-bg-card: #18181a;
--color-success: #7a8f7a;
--color-danger: #a07070;
--color-info: #6a8090;
...

/* 组件中使用 */
<style>
  @reference "tailwindcss";
  .card {
    @apply rounded-xl overflow-hidden my-2;
    background: var(--color-bg-card);
  }
</style>
```

### 配置

- `app.css` — `@import "tailwindcss"` + `@theme` 颜色定义
- `vite.config.ts` — `@tailwindcss/vite` 插件
- 组件 `<style>` — 顶部需加 `@reference "tailwindcss"` 才能使用 `@apply`

---

## 开发规范

### 1. 变更前写设计文档

任何涉及架构调整、新增 Block 类型、Store 接口变更的改动，需先在对应目录的
`DESIGN.md` 中记录设计决策，再写代码。

### 2. CSS 变量唯一来源

所有颜色必须通过 `var(--xxx)` 引用 `app.css` 中的变量，禁止硬编码色值。

### 3. Block 组件规范

- 每个 Block 接收 `{ data: XxxData }` 单一 prop
- 使用 TSDoc 注释描述 prop 和使用案例
- 样式中使用 CSS 变量
- 新增 Block 需在 `BlockRenderer.svelte` 和 `types.ts` 中注册

### 4. 类型扩展流程

新增 Block 类型需按以下顺序：

1. `types.ts` → 定义 `XxxData` 接口 + 添加到 `BlockType` union
2. `chatModel.ts` → 无需修改（接口不变）
3. `BlockRenderer.svelte` → 注册组件映射
4. 创建 `blocks/Xxx.svelte` 组件

### 5. Model 层隔离

- `model/` 目录不依赖任何 `lib/` 下的文件
- `stores/` 只依赖 `model/`
- `blocks/` 只依赖 `model/types` + 其他 blocks
- `chat/` 依赖 `blocks/`, `stores/`, `model/`
