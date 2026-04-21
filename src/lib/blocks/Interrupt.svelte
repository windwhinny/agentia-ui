<script lang="ts">
  /**
   * Interrupt — 用户中断记录
   *
   * 展示用户打断当前任务的记录。
   *
   * @prop data - 中断数据
   * @prop data.message - 中断原因描述
   * @prop data.interruptedAt - 中断时间
   * @prop data.byUser - 中断发起者
   *
   * @example
   * ```ts
   * { type: 'interrupt', data: {
   *   message: '用户打断了搜索流程，切换任务为前端实现',
   *   interruptedAt: '16:23:05', byUser: 'user'
   * }
   * ```
   */
  import { Hand, Clock } from 'lucide-svelte'
  import type { InterruptData } from '../../model/types'
  let { data }: { data: InterruptData } = $props()
</script>

<div class="banner">
  <Hand size={14} />
  <span class="text-small flex-1 min-w-0">{data.message}</span>
  <span class="meta"><Clock size={10} />{data.interruptedAt}</span>
</div>

<style>
  @reference "tailwindcss";
.banner {
  @apply flex items-center gap-2 rounded-lg my-2;
  padding: 8px 12px;
  background: var(--color-warning-bg);
  border: 1px solid var(--color-warning-border);
  color: var(--color-warning);
}
.meta {
  @apply text-[10px] flex items-center gap-1 shrink-0;
  color: var(--color-text-dim);
}
.text-small {
  @apply text-xs leading-relaxed tracking-wider truncate;
}
</style>

