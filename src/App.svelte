<script lang="ts">
  /**
   * App — 根布局组件
   *
   * 整体布局：侧边栏 + 主区域（顶部栏 + 消息列表 + 输入框）。
   * 管理移动端侧边栏的展开状态。
   *
   * @example
   * ```ts
   * // main.ts
   * import App from './App.svelte'
   * mount(App, { target: document.getElementById('app')! })
   * ```
   */
  import { onMount, tick } from 'svelte'
  import { chatStore } from './lib/stores/chatStore.svelte'
  import Sidebar from './lib/sidebar/Sidebar.svelte'
  import TopBar from './lib/shell/TopBar.svelte'
  import ChatMessage from './lib/chat/ChatMessage.svelte'
  import ChatInput from './lib/chat/ChatInput.svelte'
  import WelcomeScreen from './lib/chat/WelcomeScreen.svelte'

  let sidebarOpen = $state(false)
  let messagesEl: HTMLDivElement | null = $state(null)

  onMount(() => {
    chatStore.load()
  })

  async function scrollToBottom() {
    await tick()
    if (messagesEl) {
      messagesEl.scrollTop = messagesEl.scrollHeight
    }
  }

  $effect(() => {
    if (chatStore.activeConversation?.messages.length) {
      scrollToBottom()
    }
  })
</script>

<div class="app">
  <div class="glow"></div>

  {#if sidebarOpen}
    <div class="overlay" onclick={() => sidebarOpen = false} role="button" tabindex="0" onkeydown={(e) => { if (e.key === 'Escape') sidebarOpen = false }}></div>
  {/if}

  <Sidebar open={sidebarOpen} />

  <main>
    <TopBar onMenu={() => sidebarOpen = !sidebarOpen} />
    <div class="messages" bind:this={messagesEl}>
      {#if !chatStore.activeConversation}
        <WelcomeScreen />
      {:else}
        {#each chatStore.activeConversation.messages as msg (msg.id)}
          <ChatMessage message={msg} />
        {/each}
        {#if chatStore.isStreaming && chatStore.activeConversation.messages[chatStore.activeConversation.messages.length - 1]?.role === 'user'}
          <div class="typing">
            <span></span><span></span><span></span>
          </div>
        {/if}
      {/if}
    </div>
    <div class="input-wrap">
      <ChatInput />
    </div>
  </main>
</div>

<style>
  @reference "tailwindcss";
.app {
  @apply flex overflow-hidden;
  width: 100vw;
  height: 100vh;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 14px;
  line-height: 1.7;
  letter-spacing: 0.01em;
}
.glow {
  @apply fixed pointer-events-none z-0 opacity-25;
  bottom: -200px;
  left: 50%;
  width: 800px;
  height: 600px;
  transform: translateX(-50%);
  background: conic-gradient(from 0deg at 50% 50%, rgba(115,155,118,0.1) 0deg, rgba(128,150,168,0.07) 120deg, rgba(148,138,165,0.07) 240deg, rgba(115,155,118,0.1) 360deg);
  filter: blur(120px);
  border-radius: 50%;
  animation: breathe 6s ease-in-out infinite;
}
.overlay {
  @apply fixed inset-0 z-40;
  background: rgba(0,0,0,0.6);
}
@media (min-width: 1024px) {
  .overlay { display: none; }
}
main {
  @apply flex-1 flex flex-col relative z-10 min-w-0;
}
.messages {
  @apply flex-1 overflow-y-auto overflow-x-hidden;
}
.input-wrap {
  @apply shrink-0 pt-2 px-4 pb-4;
}
.typing {
  @apply flex items-center gap-1 pt-4 px-4 pb-8 animate-[slideIn_0.3s_ease-out];
}
.typing span {
  @apply w-2 h-2 rounded-full;
  background: var(--color-text-dim);
  animation: bounce 1.4s ease-in-out infinite;
}
.typing span:nth-child(1) { animation-delay: 0s; }
.typing span:nth-child(2) { animation-delay: 0.2s; }
.typing span:nth-child(3) { animation-delay: 0.4s; }

@keyframes breathe {
  0%, 100% { opacity: 0.2; transform: translateX(-50%) scale(1); }
  50% { opacity: 0.35; transform: translateX(-50%) scale(1.05); }
}
@keyframes slideIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-4px); }
}
</style>

