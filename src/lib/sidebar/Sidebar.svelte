<script lang="ts">
  /**
   * Sidebar — 对话列表侧边栏
   *
   * 按「今天 / 更早」分组展示对话列表，支持新建、切换、删除。
   * 移动端可收起（通过 open prop 控制）。
   *
   * @prop open - 是否展开（移动端使用）
   *
   * @example
   * ```svelte
   * <Sidebar open={sidebarOpen} />
   * ```
   */
  import { Plus, MessageSquare, Trash2, Settings } from 'lucide-svelte'
  import { chatStore } from '../stores/chatStore.svelte'
  let { open = false }: { open?: boolean } = $props()
</script>

<aside class:open>
  <div class="new-chat">
    <button onclick={() => chatStore.newChat()}>
      <Plus size={16} /> 新建对话
    </button>
  </div>
  <div class="list">
    {#if chatStore.todayConvs.length > 0}
      <div class="section">
        <h4>今天</h4>
        {#each chatStore.todayConvs as conv}
          <div class="item" class:active={chatStore.activeId === conv.id} onclick={() => chatStore.setActive(conv.id)}>
            <MessageSquare size={14} class="shrink-0" style="color:var(--text-dim)" />
            <span class="title">{conv.title}</span>
            <button class="del" onclick={(e) => { e.stopPropagation(); chatStore.deleteChat(conv.id) }}>
              <Trash2 size={12} style="color:var(--text-dim)" />
            </button>
          </div>
        {/each}
      </div>
    {/if}
    {#if chatStore.previousConvs.length > 0}
      <div class="section">
        <h4>更早</h4>
        {#each chatStore.previousConvs as conv}
          <div class="item" class:active={chatStore.activeId === conv.id} onclick={() => chatStore.setActive(conv.id)}>
            <MessageSquare size={14} class="shrink-0" style="color:var(--text-dim)" />
            <span class="title">{conv.title}</span>
            <button class="del" onclick={(e) => { e.stopPropagation(); chatStore.deleteChat(conv.id) }}>
              <Trash2 size={12} style="color:var(--text-dim)" />
            </button>
          </div>
        {/each}
      </div>
    {/if}
  </div>
  <div class="footer">
    <button><Settings size={16} style="color:var(--text-dim)" /> 设置</button>
  </div>
</aside>

<style>
  @reference "tailwindcss";
aside {
  @apply fixed flex flex-col transition-transform duration-300 ease-out;
  top: 0; bottom: 0; left: 0;
  z-index: 50;
  width: 288px;
  background: var(--color-bg-card);
  border-right: 1px solid var(--color-border-subtle);
  transform: translateX(-100%);
}
aside.open {
  transform: translateX(0);
}
@media (min-width: 1024px) {
  aside { position: relative; transform: none; }
}
.new-chat {
  @apply p-3;
}
.new-chat button {
  @apply w-full flex items-center gap-2 rounded-lg cursor-pointer transition-all duration-150 text-sm;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  background: var(--color-bg-hover);
  color: var(--color-text);
}
.new-chat button:hover {
  background: var(--color-bg-hover-strong);
}
.list {
  @apply flex-1 overflow-y-auto pb-4 px-3;
}
.section {
  @apply mb-4;
}
.section h4 {
  @apply uppercase tracking-widest mb-1 p-0;
  font-size: 10px;
  color: var(--color-text-dim);
  padding: 0 8px;
}
.item {
  @apply flex items-center gap-2 cursor-pointer transition-colors duration-150 relative;
  padding: 6px 8px;
  border-radius: 6px;
}
.item:hover {
  background: rgba(70,70,75,0.4);
}
.item.active {
  background: var(--color-border-hover);
}
.item:hover .del {
  opacity: 1;
}
.title {
  @apply text-xs flex-1 truncate;
  color: var(--color-text-muted);
}
.del {
  @apply rounded cursor-pointer transition-opacity duration-150 p-1;
  background: none;
  border: none;
  opacity: 0;
}
.del:hover {
  background: var(--color-text-dim);
}
.footer {
  @apply p-3;
  border-top: 1px solid var(--color-border-subtle);
}
.footer button {
  @apply w-full flex items-center gap-2 rounded-md cursor-pointer text-xs;
  padding: 8px;
  background: none;
  border: none;
  color: #666;
}
.footer button:hover {
  background: var(--color-bg-hover);
}
</style>

