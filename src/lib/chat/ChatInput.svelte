<script lang="ts">
  /**
   * ChatInput — 用户输入组件
   *
   * 支持文字输入、语音长按（移动端）、文件上传、/ 快捷指令。
   * Enter 发送 / Ctrl+Enter 发送可切换。
   *
   * @example
   * ```svelte
   * <ChatInput />
   * ```
   *
   * 依赖：chatStore
   */
  import { Send, Mic, MicOff, Square, Image, X, CornerDownLeft } from 'lucide-svelte'
  import { SLASH_COMMANDS } from '../../model/types'
  import { chatStore } from '../stores/chatStore.svelte'

  let input = $state('')
  let showSlash = $state(false)
  let slashFilter = $state('')
  let attachments: { file: File; preview?: string }[] = $state([])
  let isRecording = $state(false)
  let fileInput: HTMLInputElement | null = $state(null)
  let textarea: HTMLTextAreaElement | null = $state(null)
  let longPressTimer: ReturnType<typeof setTimeout> | null = $state(null)

  const filtered = $derived(
    input.startsWith('/') && showSlash
      ? SLASH_COMMANDS.filter(c => c.name.includes(slashFilter) || c.desc.includes(slashFilter))
      : []
  )

  function onInput() {
    if (input.startsWith('/')) { showSlash = true; slashFilter = input.slice(1) }
    else { showSlash = false }
    if (textarea) { textarea.style.height = 'auto'; textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px' }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey && chatStore.enterMode === 'send' && !showSlash) {
      e.preventDefault(); doSend()
    }
    if (e.key === 'Enter' && e.ctrlKey && chatStore.enterMode === 'newline') {
      e.preventDefault(); doSend()
    }
  }

  function doSend() {
    if ((!input.trim() && attachments.length === 0) || chatStore.isStreaming) return
    chatStore.send(input)
    input = ''; attachments = []; showSlash = false
    if (textarea) textarea.style.height = 'auto'
  }

  function runSlash(cmd: string) {
    input = ''; showSlash = false
    switch (cmd) {
      case '/top': window.scrollTo({ top: 0, behavior: 'smooth' }); break
      case '/new': chatStore.newChat(); break
      case '/help': break
      case '/clear': chatStore.clearActive(); break
      case '/model': chatStore.cycleModel(); break
    }
  }

  function onFileSelect(e: Event) {
    const files = (e.target as HTMLInputElement).files
    if (!files) return
    attachments = [...attachments, ...Array.from(files).map(f => ({
      file: f,
      preview: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined
    }))]
  }

  function removeAtt(i: number) { attachments = attachments.filter((_, j) => j !== i) }

  function onPointerDown() {
    if (window.innerWidth < 768) longPressTimer = setTimeout(() => isRecording = true, 500)
  }
  function onPointerUp() {
    if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null }
    if (isRecording) { isRecording = false; input += ' (语音输入内容)' }
  }
  function onPointerLeave() {
    if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null }
    isRecording = false
  }
</script>

<div class="input-area">
  {#if attachments.length > 0}
    <div class="attachments">
      {#each attachments as att, i}
        <div class="thumb">
          {#if att.preview}<img src={att.preview} alt="" />{:else}<div class="thumb-icon"><Image size={16} /></div>{/if}
          <button class="thumb-close" onclick={() => removeAtt(i)}><X size={8} /></button>
        </div>
      {/each}
    </div>
  {/if}

  {#if showSlash && filtered.length > 0}
    <div class="slash-menu">
      {#each filtered as cmd}
        <button class="slash-item" onclick={() => runSlash(cmd.name)}>
          <span class="slash-name">{cmd.name}</span>
          <span class="slash-desc">{cmd.desc}</span>
        </button>
      {/each}
    </div>
  {/if}

  <div class="input-box">
    <button class="btn-round" onclick={() => fileInput?.click()}><Image size={15} style="color:var(--text-dim)" /></button>
    <input type="file" multiple bind:this={fileInput} onchange={onFileSelect} class="hidden" />
    <textarea
      bind:this={textarea}
      bind:value={input}
      oninput={onInput}
      onkeydown={onKeyDown}
      onpointerdown={onPointerDown}
      onpointerup={onPointerUp}
      onpointerleave={onPointerLeave}
      placeholder={isRecording ? '正在录音...' : '输入消息... (输入 / 查看命令)'}
      rows={1}
      disabled={chatStore.isStreaming}
      class:recording={isRecording}
    ></textarea>
    <div class="actions">
      {#if chatStore.isStreaming}
        <button class="btn-round" onclick={() => chatStore.interrupt()}><Square size={12} style="color:var(--danger)" /></button>
      {/if}
      <button class="btn-round" onclick={() => isRecording = !isRecording}>
        {#if isRecording}<MicOff size={14} style="color:var(--danger)" />{:else}<Mic size={14} style="color:var(--text-dim)" />{/if}
      </button>
      <button class="btn-send" onclick={doSend} disabled={(!input.trim() && attachments.length === 0) || chatStore.isStreaming}>
        <Send size={14} />
      </button>
    </div>
  </div>

  <div class="toolbar">
    <span class="meta">
      {isRecording ? '长按输入框录音' : `${chatStore.selectedModel} · ${chatStore.enterMode === 'send' ? 'Enter 发送' : 'Ctrl+Enter 发送'}`}
    </span>
    <button class="meta-btn" onclick={() => chatStore.enterMode = chatStore.enterMode === 'send' ? 'newline' : 'send'}>
      <CornerDownLeft size={10} />{chatStore.enterMode === 'send' ? 'Enter' : 'Ctrl+Enter'}
    </button>
  </div>
</div>

<style>
  @reference "tailwindcss";
.input-area {
  @apply flex flex-col gap-2 mx-auto my-0;
  max-width: 768px;
}
.attachments {
  @apply flex gap-2 flex-wrap;
}
.thumb {
  @apply w-16 h-16 rounded-lg overflow-hidden relative shrink-0;
  background: var(--color-bg-hover);
  border: 1px solid var(--color-border);
}
.thumb img {
  @apply w-full h-full object-cover;
}
.thumb-icon {
  @apply w-full h-full flex items-center justify-center;
}
.thumb-close {
  @apply absolute rounded-full flex items-center justify-center cursor-pointer p-0;
  top: 2px; right: 2px;
  width: 16px; height: 16px;
  background: var(--color-text-dim);
  border: none;
  color: #ccc;
}
.slash-menu {
  @apply rounded-xl overflow-hidden;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
}
.slash-item {
  @apply flex items-center gap-2 w-full cursor-pointer text-left;
  padding: 8px 12px;
  background: none;
  border: none;
  color: inherit;
}
.slash-item:hover {
  background: var(--color-bg-hover-strong);
}
.slash-name {
  @apply text-xs text-left;
  color: var(--color-text-muted);
  width: 64px;
  flex-shrink: 0;
}
.slash-desc {
  @apply text-xs;
  color: var(--color-text-dim);
}
.input-box {
  @apply flex items-end gap-2 rounded-3xl transition-all duration-300;
  padding: 8px 12px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
}
.input-box:focus-within {
  border-color: rgba(255,255,255,0.15);
  box-shadow: 0 0 25px rgba(95,133,96,0.1);
}
textarea {
  @apply flex-1 bg-transparent border-0 outline-none resize-none text-sm leading-loose py-1;
  color: var(--color-text);
  min-height: 24px;
  max-height: 200px;
}
textarea::placeholder {
  color: var(--color-text-dim);
}
.btn-round {
  @apply w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0;
  background: transparent;
  border: 1px solid var(--color-border);
}
.btn-round:hover {
  background: var(--color-bg-hover);
}
.btn-send {
  @apply w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shrink-0 transition-all duration-200;
  background: #3d5248;
  color: var(--color-text);
  border: none;
}
.btn-send:hover:not(:disabled) {
  background: #4a6358;
  transform: scale(1.05);
}
.btn-send:disabled {
  background: var(--color-bg-hover-strong);
  color: var(--color-text-dim);
  cursor: not-allowed;
}
.actions {
  @apply flex items-center gap-1;
}
.toolbar {
  @apply flex items-center justify-between px-3;
}
.meta {
  @apply text-[10px] tracking-widest;
  color: var(--color-text-faint);
}
.meta-btn {
  @apply flex items-center gap-1 text-[10px] cursor-pointer;
  color: var(--color-text-dim);
  background: none;
  border: none;
}
.meta-btn:hover {
  color: var(--color-text-muted);
}
.recording {
  animation: pulse 1.5s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>

