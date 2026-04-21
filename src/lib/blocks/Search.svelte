<script lang="ts">
  /**
   * Search — 网络搜索记录展示
   * @see Card.svelte
   */
  import { Search, CheckCircle2, XCircle, Clock, ExternalLink } from 'lucide-svelte'
  import type { SearchData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: SearchData } = $props()
</script>

<Card>
  {#snippet icon()}<Search size={12} style="color:var(--info)" />{/snippet}
  {#snippet label()}
    <span class="label-info">搜索</span>
    <span class="meta truncate">{data.query}</span>
  {/snippet}
  {#snippet headerRight()}
    {#if data.latencyMs}<span class="meta"><Clock size={9} />{data.latencyMs}ms</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  {#if data.results}
    {#each data.results as r, i}
      <a href={r.url} target="_blank" rel="noopener noreferrer" class="result">
        <span class="meta shrink-0 mt-0.5">[{i + 1}]</span>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1">
            <span class="title">{r.title}</span>
            <ExternalLink size={10} class="shrink-0" style="color:var(--text-faint)" />
          </div>
          {#if r.snippet}<p class="snippet">{r.snippet}</p>{/if}
          <code class="url">{r.url}</code>
        </div>
      </a>
    {/each}
  {/if}
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .label-info { @apply text-[10px] tracking-widest; color: var(--color-info); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .result {
    @apply flex items-start gap-2 rounded-lg transition-colors duration-150 py-2 px-2;
    background: var(--color-bg);
    text-decoration: none;
  }
  .result:hover { background: var(--color-bg-hover); }
  .title { @apply text-xs truncate; color: #aaa; }
  .result:hover .title { color: #ccc; }
  .snippet { @apply text-[10px] truncate; color: var(--color-text-dim); }
  .url { @apply text-[10px] truncate block; color: var(--color-text-faint); }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
