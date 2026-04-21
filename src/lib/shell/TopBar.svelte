<script lang="ts">
  /**
   * TopBar — 顶部导航栏
   *
   * 显示当前对话标题，支持模型切换按钮。
   *
   * @prop onMenu - 菜单按钮点击回调（移动端展开侧边栏）
   *
   * @example
   * ```svelte
   * <TopBar onMenu={() => sidebarOpen = !sidebarOpen} />
   * ```
   */
  import { Menu, ChevronLeft, Bot } from 'lucide-svelte'
  import { chatStore } from '../stores/chatStore.svelte'
  let { onMenu }: { onMenu: () => void } = $props()
</script>

<header>
  <div class="left">
    <button class="menu-btn" onclick={onMenu}><Menu size={20} /></button>
    {#if chatStore.activeConversation}
      <button class="back" onclick={() => chatStore.newChat()}><ChevronLeft size={16} /> 返回</button>
      <h2>{chatStore.activeConversation.title}</h2>
    {/if}
  </div>
  <button class="model" onclick={() => chatStore.cycleModel()}>
    <Bot size={10} />{chatStore.selectedModel}
  </button>
</header>

<style>
  @reference "tailwindcss";
header {
  @apply flex items-center justify-between;
  padding: 12px 16px;
  border-bottom: 1px solid #161618;
}
@media (min-width: 1024px) {
  header { border-bottom-color: transparent; }
}
.left {
  @apply flex items-center gap-3;
}
.menu-btn {
  @apply rounded-lg cursor-pointer p-2;
  background: none;
  border: none;
  color: inherit;
}
.menu-btn:hover {
  background: var(--color-bg-hover);
}
@media (min-width: 1024px) {
  .menu-btn { display: none; }
}
.back {
  @apply hidden items-center gap-1 text-xs cursor-pointer;
  background: none;
  border: none;
  color: var(--color-text-dim);
}
.back:hover {
  color: var(--color-text-muted);
}
@media (min-width: 1024px) {
  .back { display: flex; }
}
h2 {
  @apply text-xs truncate m-0 font-normal;
  max-width: 200px;
  color: var(--color-text-muted);
}
@media (min-width: 768px) {
  h2 { max-width: 500px; }
}
.model {
  @apply flex items-center gap-1 rounded-md cursor-pointer text-[10px];
  padding: 2px 8px;
  background: var(--color-bg-hover);
  border: 1px solid var(--color-border-hover);
  color: var(--color-text-muted);
}
.model:hover {
  border-color: var(--color-border-active);
}
</style>

