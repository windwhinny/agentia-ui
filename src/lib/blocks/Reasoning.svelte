<script lang="ts">
  /**
   * Reasoning — 思考过程展示
   * @see Card.svelte
   */
  import { Brain, Clock } from 'lucide-svelte'
  import type { ReasoningData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: ReasoningData } = $props()
</script>

<Card collapsible>
  {#snippet icon()}<Brain size={12} style="color:var(--accent-mauve)" />{/snippet}
  {#snippet label()}<span class="label-accent">思考过程</span>{/snippet}
  {#snippet headerRight()}{#if data.durationMs}<span class="meta"><Clock size={10} />{data.durationMs}ms</span>{/if}{/snippet}

  {#each data.thoughts as thought, i}
    <div class="thought-row">
      <span class="idx">#{i + 1}</span>
      <p class="text-small">{thought}</p>
    </div>
  {/each}
</Card>

<style>
  @reference "tailwindcss";
  .label-accent {
    @apply text-[10px] tracking-widest;
    color: var(--color-accent-mauve);
  }
  .meta {
    @apply text-[10px] flex items-center gap-1;
    color: var(--color-text-dim);
  }
  .thought-row {
    @apply flex gap-2 mb-2;
  }
  .thought-row:last-child { @apply mb-0; }
  .idx {
    @apply text-[10px] mt-0.5 shrink-0;
    color: var(--color-text-faint);
  }
  .text-small {
    @apply text-xs leading-relaxed tracking-wider truncate;
    color: var(--color-text-muted);
  }
</style>
