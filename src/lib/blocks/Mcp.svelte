<script lang="ts">
  /**
   * Mcp — MCP 工具调用展示
   * @see Card.svelte
   */
  import { Box, CheckCircle2, XCircle, Clock } from 'lucide-svelte'
  import type { McpData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: McpData } = $props()
  let expanded = $state(false)
</script>

<Card collapsible expanded={expanded}>
  {#snippet icon()}<Box size={12} style="color:var(--accent-purple)" />{/snippet}
  {#snippet label()}
    <span class="label-purple">MCP</span>
    <code class="path">{data.name}</code>
  {/snippet}
  {#snippet headerRight()}
    {#if data.latencyMs}<span class="meta"><Clock size={9} />{data.latencyMs}ms</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  {#if data.params}<pre class="mono">{JSON.stringify(data.params, null, 2)}</pre>{/if}
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .label-purple { @apply text-[10px] tracking-widest; color: var(--color-accent-purple); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .path { @apply text-[10px] truncate; color: var(--color-text-dim); }
  .mono { @apply font-mono text-xs leading-loose rounded-lg overflow-x-auto; color: var(--color-text-dim); background: var(--color-bg-elevated); padding: 8px; }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
