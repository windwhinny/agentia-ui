<script lang="ts">
  /**
   * Vision — 视觉分析结果展示
   * @see Card.svelte
   */
  import { Eye, CheckCircle2, XCircle, Clock, FileImage } from 'lucide-svelte'
  import type { VisionData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: VisionData } = $props()
</script>

<Card>
  {#snippet icon()}<Eye size={12} style="color:var(--accent-mauve)" />{/snippet}
  {#snippet label()}
    <span class="label-mauve">视觉分析</span>
    <code class="path">{data.imageName}</code>
  {/snippet}
  {#snippet headerRight()}
    {#if data.latencyMs}<span class="meta"><Clock size={9} />{data.latencyMs}ms</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  <div class="flex gap-3">
    <div class="img-placeholder"><FileImage size={20} style="color:var(--text-faint)" /></div>
    <p class="text-small flex-1">{data.description}</p>
  </div>
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .label-mauve { @apply text-[10px] tracking-widest; color: var(--color-accent-mauve); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .path { @apply text-[10px] truncate; color: var(--color-text-dim); }
  .img-placeholder { @apply w-20 h-20 rounded-lg flex items-center justify-center shrink-0; background: var(--color-bg-hover); border: 1px solid var(--color-border-subtle); }
  .text-small { @apply text-xs leading-relaxed tracking-wider; color: var(--color-text-muted); }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
