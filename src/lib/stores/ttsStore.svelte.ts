// ═══════════════════════════════════════════════════════════
// TtsStore — TTS 引擎状态管理
//
// 模拟真实语音合成：逐字播放、标点停顿、全局互斥。
// 生产环境替换：接入浏览器 SpeechSynthesis 或远程 TTS API。
// ═══════════════════════════════════════════════════════════

interface TtsCallbacks {
  onProgress?: (charIndex: number) => void
  onStart?: () => void
  onEnd?: () => void
}

/**
 * TTS 引擎状态管理 Store
 *
 * 全局单例，同一时间只能播放一条消息的语音。
 * 支持逐字进度追踪（用于文本高亮）。
 *
 * @example
 * ```svelte
 * <script>
 *   import { ttsStore } from './stores/ttsStore.svelte'
 *   function toggle() {
 *     ttsStore.play('msg-id', '你好世界')
 *   }
 * </script>
 * ```
 */
class TtsStore {
  /** 当前正在播放的消息 ID */
  activeMsgId = $state<string | null>(null)
  /** 当前播放到第几个字符 */
  progress = $state(0)
  /** 播放状态 */
  status = $state<'idle' | 'playing' | 'paused'>('idle')

  private timer: ReturnType<typeof setTimeout> | null = null
  private cancelled = false
  private callbacks: Map<string, TtsCallbacks> = new Map()

  /** 注册消息回调 */
  register(msgId: string, cbs: TtsCallbacks) {
    this.callbacks.set(msgId, cbs)
  }

  /** 注销消息回调 */
  unregister(msgId: string) {
    this.callbacks.delete(msgId)
  }

  /**
   * 播放某条消息的文本
   *
   * 如果另一消息正在播放，自动停止前一条。
   * 根据标点符号智能调整停顿时长。
   */
  play(msgId: string, text: string) {
    if (this.activeMsgId && this.activeMsgId !== msgId) {
      this._stopInternal()
    }
    this.activeMsgId = msgId
    this.cancelled = false
    this.status = 'playing'
    this.callbacks.get(msgId)?.onStart?.()
    this._schedule(msgId, text, 0)
  }

  /** 暂停当前播放 */
  pause() {
    this.cancelled = true
    this.status = 'paused'
    if (this.timer) clearTimeout(this.timer)
  }

  /** 停止并复位 */
  stop() {
    this._stopInternal()
  }

  private _schedule(msgId: string, text: string, idx: number) {
    if (this.cancelled || this.activeMsgId !== msgId) return
    this.progress = idx
    this.callbacks.get(msgId)?.onProgress?.(idx)

    if (idx >= text.length - 1) {
      this.callbacks.get(msgId)?.onEnd?.()
      this._stopInternal()
      return
    }

    const char = text[idx] || ''
    let delay = 180
    if ('，。！？；：'.includes(char)) delay = 500
    else if ('、'.includes(char)) delay = 300
    else if (char === ' ') delay = 80
    else if (char === '\n') delay = 600
    else if (/[a-zA-Z]/.test(char)) delay = 100
    else if (/[0-9]/.test(char)) delay = 130
    else if (/[,.!?;:]/.test(char)) delay = 450
    else if (/[a-zA-Z0-9]/.test(char)) delay = 110

    this.timer = setTimeout(() => this._schedule(msgId, text, idx + 1), delay)
  }

  private _stopInternal() {
    this.cancelled = true
    this.activeMsgId = null
    this.progress = 0
    this.status = 'idle'
    if (this.timer) clearTimeout(this.timer)
    this.timer = null
  }
}

/** 全局 TTS Store 单例 */
export const ttsStore = new TtsStore()
