// ═══════════════════════════════════════════════════════════
// ChatModel — AI 对话服务接口
//
// 生产环境实现此接口，替换 MockChatModel。
// 核心方法 sendMessage 返回 AsyncGenerator，用于流式输出。
// ═══════════════════════════════════════════════════════════

import type { Conversation, Message } from './types'

/**
 * AI 对话服务接口
 *
 * 生产环境需实现此接口的所有方法。
 * sendMessage 使用 AsyncGenerator 实现流式输出。
 *
 * @example
 * ```ts
 * class ApiChatModel implements ChatModel {
 *   async *sendMessage(convId: string, content: string): AsyncGenerator<Message> {
 *     const stream = await fetchSSE('/api/chat', { convId, content })
 *     for await (const chunk of stream) {
 *       yield { id: 'msg-1', role: 'assistant', content: chunk, timestamp: '14:22' }
 *     }
 *   }
 * }
 * ```
 */
export interface ChatModel {
  /** 获取所有对话 */
  getConversations(): Promise<Conversation[]>

  /** 获取单个对话 */
  getConversation(id: string): Promise<Conversation | undefined>

  /** 创建新对话 */
  createConversation(): Promise<Conversation>

  /** 删除对话 */
  deleteConversation(id: string): Promise<void>

  /**
   * 发送消息，返回流式 AI 回复
   *
   * 每次 yield 的 Message 表示一次更新。UI 层通过 msg.id
   * 比对判断是更新已有消息还是追加新消息。
   */
  sendMessage(convId: string, content: string): AsyncGenerator<Message>

  /** 中断当前生成 */
  interrupt(): Promise<void>
}

/**
 * 创建 ChatModel 实例的工厂函数
 *
 * 默认返回 MockChatModel，生产环境替换此实现。
 */
export function createChatModel(): ChatModel {
  const { MockChatModel } = require('./mockChatModel')
  return new MockChatModel()
}
