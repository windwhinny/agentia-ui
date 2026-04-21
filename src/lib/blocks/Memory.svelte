<script lang="ts">
  /**
   * Memory — 记忆管理展示
   *
   * 展示记忆条目的增删记录，以及记忆窗口使用率。
   *
   * @prop data - 记忆数据
   * @prop data.entries - 记忆条目数组
   * @prop data.windowSize - 窗口大小
   * @prop data.usedTokens - 已用 token 数
   * @prop data.maxTokens - 最大 token 数
   *
   * @example
   * ```ts
   * { type: 'memory', data: {
   *   entries: [
   *     { id: 'm1', content: '用户偏好 async/await', action: 'added', timestamp: '10:23' },
   *   ],
   *   windowSize: 20, usedTokens: 1847, maxTokens: 8192
   * }
   * ```
   */
  import { Database, ChevronDown, ChevronRight, Plus, Minus, HardDrive } from 'lucide-svelte'
  import type { MemoryData } from '../../model/types'
  let { data }: { data: MemoryData } = $props()
  let expanded = $state(true)
  const usagePercent = $derived(Math.round((data.usedTokens / data.maxTokens) * 100))
</script>

<div class="card">
  <div class="card-header">
    <div class="card-header-left">
      <button onclick={() => expanded = !expanded} class="collapsible-trigger">
        {#if expanded}<ChevronDown size={12} />{:else}<ChevronRight size={12} />{/if}
      </button>
      <Database size={12} style="color:var(--text-dim)" />
      <span class="label">记忆管理</span>
    </div>
    <div class="card-header-right">
      <span class="meta"><HardDrive size={10} />{data.windowSize}条</span>
      <span class="meta">{usagePercent}% ({data.usedTokens.toLocaleString()} / {data.maxTokens.toLocaleString()})</span>
    </div>
  </div>
  {#if expanded}
    <div class="card-body">
      {#each data.entries as entry}
        <div class="entry" style={entry.action === 'added' ? 'background:rgba(122,143,122,0.05)' : 'background:rgba(160,112,112,0.05)'}>
          {#if entry.action === 'added'}<Plus size={11} class="shrink-0" style="color:var(--success)" />{:else}<Minus size={11} class="shrink-0" style="color:var(--danger)" />{/if}
          <span class="text-small flex-1 truncate">{entry.content}</span>
          <span class="meta">{entry.timestamp}</span>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  @reference "tailwindcss";
.card {
  @apply rounded-xl overflow-hidden my-2;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
}
.card-header {
  @apply flex items-center gap-2 py-2 px-3;
  border-bottom: 1px solid var(--color-border);
}
.card-header-left {
  @apply flex items-center gap-2 flex-1 min-w-0;
}
.card-header-right {
  @apply flex items-center gap-2 shrink-0;
}
.card-body {
  @apply py-2 px-3;
}
.collapsible-trigger {
  @apply flex items-center gap-1.5 cursor-pointer;
  background: none;
  border: none;
  color: inherit;
}
.collapsible-trigger:hover {
  opacity: 0.8;
}
.label {
  @apply text-[10px] tracking-widest;
  color: var(--color-text-dim);
}
.meta {
  @apply text-[10px] flex items-center gap-1;
  color: var(--color-text-dim);
}
.entry {
  @apply flex items-center gap-2 rounded-md mb-1;
  padding: 6px 8px;
}
.entry:last-child {
  @apply mb-0;
}
.text-small {
  @apply text-xs leading-relaxed tracking-wider truncate flex-1;
  color: var(--color-text-muted);
}
</style>

