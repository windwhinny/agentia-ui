// ═══════════════════════════════════════════════════════════
// Agentia — 核心类型定义
//
// 此文件是前后端共享的契约，定义了所有数据结构。
// 新增 Block 类型时：
//   1. 定义 XxxData 接口
//   2. 将类型名添加到 BlockType union
//   3. 在 BlockRenderer.svelte 中注册组件映射
// ═══════════════════════════════════════════════════════════

/** 消息发送者角色 */
export type Role = 'user' | 'assistant'

/** Block 类型标识符 — 对应一种 Agent 交互能力 */
export type BlockType =
  | 'reasoning'          // 思考过程
  | 'execution_plan'     // 执行计划
  | 'command'            // Shell 命令执行
  | 'file_operation'     // 文件读写操作
  | 'media'              // 图片/文件展示
  | 'memory'             // 记忆管理
  | 'choice'             // 选项提问
  | 'skill'              // Skill 工具调用
  | 'mcp'                // MCP 工具调用
  | 'search'             // 网络搜索
  | 'vision'             // 视觉分析
  | 'tool_call'          // 通用工具调用
  | 'server_status'      // 服务器状态
  | 'code_diff'          // 代码 Diff
  | 'interrupt'          // 用户中断

/** 消息中的结构化交互块 */
export interface MessageBlock {
  /** Block 类型标识 */
  type: BlockType
  /** Block 具体数据，类型由 type 决定 */
  data?: Record<string, unknown>
}

/** 单条消息 */
export interface Message {
  /** 唯一标识 */
  id: string
  /** 发送者 */
  role: Role
  /** 纯文本内容（可选） */
  content?: string
  /** 结构化交互块数组（可选） */
  blocks?: MessageBlock[]
  /** 显示时间，如 "14:22" */
  timestamp: string
}

/** 对话 */
export interface Conversation {
  /** 唯一标识 */
  id: string
  /** 对话标题 */
  title: string
  /** 消息列表 */
  messages: Message[]
  /** 创建时间 */
  createdAt: Date
}

// ─── Block 数据类型 ──────────────────────────────────────

/** 思考过程数据 */
export interface ReasoningData {
  /** 思考步骤文本数组 */
  thoughts: string[]
  /** 思考耗时（毫秒） */
  durationMs?: number
}

/** 执行计划步骤 */
export interface PlanStep {
  id: string
  title: string
  status: 'completed' | 'pending' | 'running' | 'failed'
  durationMs?: number
  error?: string
}

/** 执行计划数据 */
export interface ExecutionPlanData {
  title: string
  steps: PlanStep[]
  totalDurationMs?: number
}

/** 命令执行数据 */
export interface CommandData {
  /** 命令文本 */
  command: string
  /** 执行状态 */
  status: 'running' | 'success' | 'failed' | 'interrupted'
  /** 标准输出 */
  output?: string
  /** 错误输出 */
  error?: string
  /** 退出码 */
  exitCode?: number
  /** 执行耗时（毫秒） */
  durationMs?: number
  /** 是否允许中断 */
  allowInterrupt?: boolean
  /** 是否允许后台运行 */
  allowBackground?: boolean
}

/** 文件操作数据 */
export interface FileOperationData {
  operation: 'read' | 'write' | 'delete' | 'list'
  path: string
  status: 'success' | 'failed'
  content?: string
  error?: string
  size?: string
}

/** 媒体项 */
export interface MediaItem {
  type: 'image' | 'file'
  name: string
  url?: string
  size?: string
  mimeType?: string
}

/** 媒体数据 */
export interface MediaData {
  items: MediaItem[]
}

/** 记忆条目 */
export interface MemoryEntry {
  id: string
  content: string
  action: 'added' | 'removed'
  timestamp: string
}

/** 记忆管理数据 */
export interface MemoryData {
  entries: MemoryEntry[]
  windowSize: number
  usedTokens: number
  maxTokens: number
}

/** 选项提问数据 */
export interface ChoiceData {
  question: string
  options: string[]
}

/** 代码 Diff 行 */
export interface DiffLine {
  type: 'add' | 'del' | 'neutral'
  content: string
  oldLine?: number
  newLine?: number
}

/** Skill 文件变更 */
export interface SkillFile {
  path: string
  additions: number
  deletions: number
  lines: DiffLine[]
}

/** Skill 调用数据 */
export interface SkillData {
  name: string
  action: 'read' | 'write'
  status: 'success' | 'failed'
  files?: SkillFile[]
  error?: string
  latencyMs?: number
}

/** MCP 调用数据 */
export interface McpData {
  name: string
  params?: Record<string, unknown>
  status: 'success' | 'failed'
  error?: string
  latencyMs?: number
}

/** 搜索结果 */
export interface SearchResult {
  title: string
  url: string
  snippet?: string
}

/** 搜索数据 */
export interface SearchData {
  query: string
  status: 'success' | 'failed'
  results?: SearchResult[]
  error?: string
  latencyMs?: number
}

/** 视觉分析数据 */
export interface VisionData {
  imageName: string
  description: string
  status: 'success' | 'failed'
  error?: string
  latencyMs?: number
}

/** 通用工具调用数据 */
export interface ToolCallData {
  tool: 'skill' | 'mcp' | 'vision' | 'search'
  name: string
  params?: Record<string, unknown>
  status: 'success' | 'failed'
  result?: string
  error?: string
  latencyMs?: number
}

/** 服务器状态数据 */
export interface ServerStatusData {
  type: 'connected' | 'disconnected' | 'reconnecting' | 'api_error'
  message: string
  timestamp: string
  retryCount?: number
  errorCode?: string
}

/** 代码 Diff 数据 */
export interface CodeDiffData {
  file: string
  lines: DiffLine[]
  additions: number
  deletions: number
}

/** 中断记录数据 */
export interface InterruptData {
  message: string
  interruptedAt: string
  byUser: string
}

// ─── Slash 命令 ──────────────────────────────────────────

/** 快捷指令 */
export interface SlashCommand {
  id: string
  name: string
  desc: string
}

/** 预定义快捷指令列表 */
export const SLASH_COMMANDS: SlashCommand[] = [
  { id: '/top',   name: '/top',   desc: '回到对话顶部' },
  { id: '/new',   name: '/new',   desc: '新建对话' },
  { id: '/help',  name: '/help',  desc: '显示命令列表' },
  { id: '/clear', name: '/clear', desc: '清空当前对话' },
  { id: '/model', name: '/model', desc: '切换模型' },
]
