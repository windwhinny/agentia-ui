<script lang="ts">
  /**
   * ToolCall — 通用工具调用展示
   * @see Card.svelte
   */
  import { Wrench, CheckCircle2, XCircle, Clock } from 'lucide-svelte'
  import type { ToolCallData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: ToolCallData } = $props()
  let expanded = $state(false)

  const labels = { skill: 'Skill', mcp: 'MCP', vision: '视觉分析', search: '搜索' }
</script>

<Card collapsible expanded={expanded}>
  {#snippet icon()}<Wrench size={12} style="color:var(--text-dim)" />{/snippet}
  {#snippet label()}
    <span class="meta-muted">{labels[data.tool]}</span>
    <code class="path">{data.name}</code>
  {/snippet}
  {#snippet headerRight()}
    {#if data.latencyMs}<span class="meta"><Clock size={9} />{data.latencyMs}ms</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  {#if data.params}<pre class="mono">{JSON.stringify(data.params, null, 2)}</pre>{/if}
  {#if data.result}<p class="result-text">{data.result}</p>{/if}
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .meta-muted { @apply text-[10px]; color: var(--color-text-muted); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .path { @apply text-[10px] truncate; color: var(--color-text-faint); }
  .mono { @apply font-mono text-xs leading-loose rounded-lg overflow-x-auto; color: var(--color-text-dim); background: var(--color-bg-elevated); padding: 8px; }
  .result-text { font-size: 12px; color: var(--color-text-dim); }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
