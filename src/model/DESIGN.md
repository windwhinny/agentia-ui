# 数据层设计文档

## 职责

`src/model/` 是整个项目的数据契约层，定义了 UI 与后端之间的所有类型接口。
**此目录不依赖任何 `src/lib/` 下的文件**，确保可以独立替换为生产环境的远程实现。

## 文件说明

| 文件 | 职责 |
|------|------|
| `types.ts` | 全部类型定义：Conversation、Message、15 种 Block 数据类型 |
| `chatModel.ts` | `ChatModel` 接口定义 + 工厂函数 `createChatModel()` |
| `mockChatModel.ts` | Mock 实现，含 6 个完整对话场景用于开发调试 |

## 核心类型

### Conversation

```ts
interface Conversation {
  id: string           // 唯一标识
  title: string        // 对话标题
  messages: Message[]  // 消息列表
  createdAt: Date      // 创建时间
}
```

### Message

```ts
interface Message {
  id: string
  role: 'user' | 'assistant'
  content?: string                 // 纯文本内容
  blocks?: MessageBlock[]          // 结构化交互块
  timestamp: string                // 显示时间
}
```

### MessageBlock

`MessageBlock` 是 Agent 交互的核心载体。每个 Block 有 `type` 和 `data`：

```ts
interface MessageBlock {
  type: BlockType       // 15 种类型之一
  data?: Record<string, unknown>
}
```

### BlockType 完整列表

| 类型 | 对应组件 | 用途 |
|------|----------|------|
| `reasoning` | Reasoning | AI 思考过程 |
| `execution_plan` | ExecutionPlan | 多步骤执行计划 |
| `command` | Command | Shell 命令执行 |
| `file_operation` | FileOperation | 文件读写操作 |
| `media` | Media | 图片/文件展示 |
| `memory` | Memory | 记忆增删管理 |
| `choice` | Choice | 向用户提问选项 |
| `skill` | Skill | Skill 工具调用 |
| `mcp` | Mcp | MCP 工具调用 |
| `search` | Search | 网络搜索记录 |
| `vision` | Vision | 视觉分析图片 |
| `server_status` | ServerStatus | 连接状态变化 |
| `code_diff` | CodeDiff | 代码变更展示 |
| `interrupt` | Interrupt | 用户中断记录 |
| `tool_call` | ToolCall | 通用工具调用 |

## 扩展 Block 类型流程

1. 在 `types.ts` 中：
   - 定义 `XxxData` 接口
   - 将类型名添加到 `BlockType` union
2. 在 `BlockRenderer.svelte` 中注册组件映射
3. 创建 `blocks/Xxx.svelte` 组件，接收 `{ data: XxxData }`

## ChatModel 接口

```ts
interface ChatModel {
  getConversations(): Promise<Conversation[]>
  getConversation(id: string): Promise<Conversation | undefined>
  createConversation(): Promise<Conversation>
  deleteConversation(id: string): Promise<void>
  sendMessage(convId: string, content: string): AsyncGenerator<Message>
  interrupt(): Promise<void>
}
```

### 流式输出约定

`sendMessage` 返回 `AsyncGenerator<Message>`，每次 yield 一个更新后的 Message
对象。UI 层通过比较 `msg.id` 来判断是更新已有消息还是追加新消息。

### 生产环境替换

实现 `ChatModel` 接口，在 `chatStore.svelte.ts` 中替换：

```ts
private model = new YourProductionChatModel()
```
