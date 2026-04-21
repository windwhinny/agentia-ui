# 组件层设计文档

## 架构概览

```
App.svelte
├── Sidebar              ← 对话列表（只读/操作）
├── TopBar               ← 模型切换、汉堡菜单
├── messages
│   ├── WelcomeScreen    ← 空态欢迎页
│   └── ChatMessage[]    ← 消息渲染（含 TTS）
│       └── BlockRenderer → Block[]
└── ChatInput            ← 输入框（文字/语音/文件）
```

## 模块划分

### stores/

| Store | 职责 |
|-------|------|
| `chatStore` | 对话列表管理、消息收发、流式处理 |
| `ttsStore` | TTS 引擎状态管理、全局互斥播放 |

### chat/

| 组件 | 职责 |
|------|------|
| ChatMessage | 渲染 user/assistant 消息；AI 文本支持 TTS 高亮 |
| ChatInput | 输入框：文字输入、语音长按、文件上传、/ 快捷指令 |
| WelcomeScreen | 空对话时展示的欢迎页面 |

### blocks/

所有 Block 组件共享统一的接口约定：

```svelte
<script lang="ts">
  import type { XxxData } from '../../model/types'
  let { data }: { data: XxxData } = $props()
</script>
```

Block 的视觉层级系统：

- **Card**（外层卡片）：`border: 1px solid var(--border)`，`border-radius: 12px`
- **Card Header**（头部信息行）：左右分布，左侧 icon + label + 描述，右侧元信息 + 状态
- **Card Body**（内容区）：展开/收起的内容

### sidebar/

Sidebar 管理对话列表，按「今天 / 更早」分组。移动端可收起。

### shell/

TopBar 显示当前对话标题和模型切换按钮。

## TTS 设计

### 架构

- `ttsStore` 是全局单例，管理唯一的播放源
- 每条 ChatMessage 通过 `ttsStore.activeMsgId === message.id` 判断是否处于播放状态
- 播放时逐字高亮：已播放 → `--tts-hl`，未播放 → `--tts-dim`

### 播放控制

- 点击 ▶ 开始播放
- 播放中按钮变绿色（`--tts-accent`）
- 点击 ⏸ 暂停，高亮消失但保留进度
- 切换消息自动停止前一条

## 响应式断点

| 断点 | 用途 |
|------|------|
| `768px` | 用户消息最大宽度 75% |
| `1024px` | 侧边栏常驻显示、汉堡菜单隐藏 |

## 依赖规则

```
model/          → 无依赖（最底层）
stores/         → model/
blocks/         → model/types
chat/           → blocks/, stores/, model/
sidebar/        → stores/
shell/          → stores/
App.svelte      → 所有模块
```
