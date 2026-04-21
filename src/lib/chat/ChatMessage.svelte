<script lang="ts">
  /**
   * ChatMessage — 消息渲染组件
   *
   * 渲染 user / assistant 消息。AI 文本支持 TTS 逐字高亮播放。
   * 用户消息右对齐气泡，AI 消息全宽。
   *
   * @prop message - 消息对象
   * @prop message.role - 'user' | 'assistant'
   * @prop message.content - 文本内容
   * @prop message.blocks - Block 数组
   * @prop message.timestamp - 显示时间
   *
   * @example
   * ```svelte
   * {#each messages as msg}
   *   <ChatMessage message={msg} />
   * {/each}
   * ```
   */
  import { Play, Pause } from 'lucide-svelte'
  import type { Message } from '../../model/types'
  import BlockRenderer from '../blocks/BlockRenderer.svelte'
  import { ttsStore } from '../stores/ttsStore.svelte'

  let { message }: { message: Message } = $props()
  const isAI = $derived(message.role === 'assistant')

  const textChars = $derived(message.content ? message.content.split('') : [])
  const hasText = $derived(message.content && message.content.length > 0)

  const isTtsActive = $derived(ttsStore.activeMsgId === message.id)
  const ttsStatus = $derived(isTtsActive ? ttsStore.status : 'idle')

  function toggleTts() {
    if (!message.content) return
    if (ttsStatus === 'playing') ttsStore.pause()
    else ttsStore.play(message.id, message.content)
  }

  function isHighlighted(i: number): boolean {
    if (!isTtsActive) return false
    return i <= ttsStore.progress
  }
</script>

{#if !isAI}
  <div class="user-msg">
    <div class="bubble-wrap">
      <div class="bubble">
        <p>{message.content}</p>
      </div>
      <span class="time">{message.timestamp}</span>
    </div>
  </div>
{:else}
  <div class="ai-msg">
    {#if hasText}
      <div class="text-row">
        <p class="body">
          {#each textChars as char, i}
            <span class={isHighlighted(i) ? 'hl' : isTtsActive ? 'dim' : ''}>{char}</span>
          {/each}
        </p>
        <button
          class="tts-btn"
          class:playing={ttsStatus === 'playing'}
          onclick={toggleTts}
          title={ttsStatus === 'playing' ? '暂停' : '语音播报'}
        >
          {#if ttsStatus === 'playing'}<Pause size={12} />{:else}<Play class="ml-px" />{/if}
        </button>
      </div>
    {/if}
    {#if message.blocks}
      {#each message.blocks as block}<BlockRenderer {block} />{/each}
    {/if}
    <span class="time">{message.timestamp}</span>
  </div>
{/if}

<style>
  @reference "tailwindcss";
.user-msg {
  @apply flex justify-end py-2 px-4;
}
.bubble-wrap {
  @apply flex flex-col gap-1;
  max-width: 85%;
}
@media (min-width: 768px) {
  .bubble-wrap { max-width: 75%; }
}
.bubble {
  @apply rounded-2xl rounded-tr;
  padding: 10px 16px;
  background: var(--color-border-hover);
  border: 1px solid var(--color-border-active);
}
.bubble p {
  @apply text-sm leading-loose m-0;
  color: var(--color-text);
}
.ai-msg {
  @apply flex flex-col gap-1 py-2 px-4;
}
.text-row {
  @apply flex items-start gap-1.5;
}
.body {
  @apply text-base leading-loose m-0 break-words flex-1;
  color: var(--color-text);
}
.body span {
  @apply transition-colors duration-100;
}
.body .dim {
  color: var(--color-tts-dim);
}
.body .hl {
  color: var(--color-tts-hl);
  text-shadow: 0 0 14px rgba(95,133,96,0.4);
}
.tts-btn {
  @apply w-[22px] h-[22px] rounded-full bg-transparent flex items-center justify-center cursor-pointer shrink-0 mt-[3px] p-0 transition-all duration-200;
  border: 1px solid transparent;
  color: var(--color-text-dim);
  opacity: 0.5;
}
.tts-btn:hover {
  background: var(--color-bg-hover);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
  opacity: 1;
}
.tts-btn.playing {
  opacity: 1;
  background: rgba(95,133,96,0.1);
  border-color: rgba(95,133,96,0.2);
  color: var(--color-tts-accent);
}
.tts-btn.playing:hover {
  background: rgba(95,133,96,0.15);
  border-color: rgba(95,133,96,0.3);
}
.time {
  @apply text-right text-[10px] tracking-widest;
  color: var(--color-text-dim);
}
.ai-msg .time {
  @apply text-left;
}
</style>

