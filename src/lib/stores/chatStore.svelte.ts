// ═══════════════════════════════════════════════════════════
// ChatStore — 对话状态管理（Svelte 5 Runes）
//
// 单例模式，管理对话列表、活跃对话、消息收发、流式输出。
// ═══════════════════════════════════════════════════════════

import type { Conversation, Message, Role } from '../../model/types'
import { MockChatModel } from '../../model/mockChatModel'

/**
 * 对话状态管理 Store
 *
 * @example
 * ```svelte
 * <script>
 *   import { chatStore } from './stores/chatStore.svelte'
 * 
 *   // 发送消息
 *   function send() { chatStore.send('你好') }
 * 
 *   // 访问状态
 *   const conv = $derived(chatStore.activeConversation)
 * </script>
 * ```
 */
class ChatStore {
  /** 所有对话列表 */
  conversations = $state<Conversation[]>([])
  /** 当前活跃对话 ID */
  activeId = $state<string | null>(null)
  /** 是否加载中 */
  isLoading = $state(false)
  /** 是否正在流式输出 */
  isStreaming = $state(false)
  /** 当前选择的模型名 */
  selectedModel = $state('GPT-4')
  /** Enter 键行为：send 发送 / newline 换行 */
  enterMode = $state<'send' | 'newline'>('send')

  private model = new MockChatModel()

  /** 当前活跃对话对象 */
  get activeConversation(): Conversation | undefined {
    return this.conversations.find(c => c.id === this.activeId)
  }

  /** 今天的对话 */
  get todayConvs(): Conversation[] {
    const today = new Date().toDateString()
    return this.conversations.filter(c => new Date(c.createdAt).toDateString() === today)
  }

  /** 更早的对话 */
  get previousConvs(): Conversation[] {
    const today = new Date().toDateString()
    return this.conversations.filter(c => new Date(c.createdAt).toDateString() !== today)
  }

  /** 加载所有对话 */
  async load() {
    this.conversations = await this.model.getConversations()
    if (this.conversations.length > 0 && !this.activeId) {
      this.activeId = this.conversations[0].id
    }
  }

  /** 创建新对话 */
  async newChat() {
    const conv = await this.model.createConversation()
    this.conversations = [conv, ...this.conversations]
    this.activeId = conv.id
  }

  /** 删除对话 */
  async deleteChat(id: string) {
    await this.model.deleteConversation(id)
    this.conversations = this.conversations.filter(c => c.id !== id)
    if (this.activeId === id) {
      this.activeId = this.conversations[0]?.id ?? null
    }
  }

  /**
   * 发送消息
   *
   * 触发流式输出，逐条 yield Message 并更新到当前对话。
   */
  async send(content: string) {
    if (!this.activeId) return
    this.isStreaming = true
    try {
      for await (const msg of this.model.sendMessage(this.activeId, content)) {
        const conv = this.conversations.find(c => c.id === this.activeId!)
        if (conv) {
          const idx = conv.messages.findIndex(m => m.id === msg.id)
          if (idx >= 0) conv.messages[idx] = msg
          else conv.messages.push(msg)
          this.conversations = [...this.conversations]
        }
      }
    } finally {
      this.isStreaming = false
    }
  }

  /** 中断当前流式输出 */
  async interrupt() {
    await this.model.interrupt()
    this.isStreaming = false
  }

  /** 设置活跃对话 */
  setActive(id: string) {
    this.activeId = id
  }

  /** 切换模型 */
  cycleModel() {
    const models = ['GPT-4', 'Claude 3', 'GPT-3.5']
    const idx = models.indexOf(this.selectedModel)
    this.selectedModel = models[(idx + 1) % models.length]
  }

  /** 清空当前对话 */
  clearActive() {
    const conv = this.conversations.find(c => c.id === this.activeId)
    if (conv) conv.messages = []
  }
}

/** 全局对话 Store 单例 */
export const chatStore = new ChatStore()
