<script lang="ts">
  /**
   * Card — 通用卡片容器
   *
   * 提供统一的卡片结构：折叠按钮 + header-left（图标/label） +
   * header-right（耗时/状态/自定义操作） + body。
   *
   * @prop collapsible — 是否支持展开/收起
   * @prop expanded — 默认展开状态
   * @prop borderColor — 边框颜色（默认 --color-border）
   *
   * @example
   * ```svelte
   * <Card collapsible borderColor="var(--color-success-border)">
   *   {#snippet icon()}<CheckCircle2 size={12} />{/snippet}
   *   {#snippet label()}<span class="label">成功</span><code class="path">{cmd}</code>{/snippet}
   *   {#snippet headerRight()}<span class="meta">45ms</span>{/snippet}
   *   <pre>输出内容</pre>
   * </Card>
   * ```
   */
  import { ChevronDown, ChevronRight } from 'lucide-svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    collapsible?: boolean
    expanded?: boolean
    borderColor?: string
    icon?: Snippet
    label?: Snippet
    headerRight?: Snippet
    children?: Snippet
  }

  let {
    collapsible = false,
    expanded: initialExpanded = true,
    borderColor = 'var(--color-border)',
    icon,
    label,
    headerRight,
    children
  }: Props = $props()

  let expanded = $state(initialExpanded)
</script>

<div class="card" style="border-color: {borderColor}">
  <div class="card-header">
    <div class="card-header-left">
      {#if collapsible}
        <button class="collapsible-trigger" onclick={() => expanded = !expanded}>
          {#if expanded}<ChevronDown size={12} />{:else}<ChevronRight size={12} />{/if}
        </button>
      {:else}
        <div class="placeholder"></div>
      {/if}
      {@render icon?.()}
      {@render label?.()}
    </div>
    <div class="card-header-right">
      {@render headerRight?.()}
    </div>
  </div>
  {#if !collapsible || expanded}
    <div class="card-body">
      {@render children?.()}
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
    @apply flex items-center gap-1.5 shrink-0;
  }
  .card-body {
    @apply py-2 px-3;
  }
  .collapsible-trigger {
    @apply flex items-center gap-1.5 cursor-pointer shrink-0 p-0;
    background: none;
    border: none;
    color: inherit;
  }
  .collapsible-trigger:hover { opacity: 0.8; }
  .placeholder { width: 18px; flex-shrink: 0; }
</style>
