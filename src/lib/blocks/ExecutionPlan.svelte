<script lang="ts">
  /**
   * ExecutionPlan — 执行计划展示
   * @see Card.svelte
   */
  import { ListChecks, CheckCircle2, Circle, Loader2, XCircle, Clock } from 'lucide-svelte'
  import type { ExecutionPlanData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: ExecutionPlanData } = $props()

  const statusIcon = { completed: CheckCircle2, pending: Circle, running: Loader2, failed: XCircle }
  const statusColor = {
    completed: 'var(--success)', pending: 'var(--text-dim)', running: 'var(--info)', failed: 'var(--danger)'
  }
  const completed = $derived(data.steps.filter(s => s.status === 'completed').length)
</script>

<Card>
  {#snippet icon()}<ListChecks size={12} style="color:var(--info)" />{/snippet}
  {#snippet label()}
    <span class="label-info">执行计划</span>
    <span class="meta truncate">{data.title}</span>
  {/snippet}
  {#snippet headerRight()}
    <span class="meta">{completed}/{data.steps.length}</span>
    {#if data.totalDurationMs}<span class="meta"><Clock size={9} />{data.totalDurationMs}ms</span>{/if}
  {/snippet}

  {#each data.steps as step}
    {@const Icon = statusIcon[step.status]}
    <div class="step-row">
      <span class={step.status === 'running' ? 'spin' : ''}>
        <Icon size={12} style="color:{statusColor[step.status]}" />
      </span>
      <span class="text-small">{step.title}</span>
      {#if step.status === 'completed' && step.durationMs}
        <span class="meta">{step.durationMs}ms</span>
      {:else if step.status === 'failed' && step.error}
        <span class="meta-danger">{step.error}</span>
      {:else if step.status === 'pending'}
        <span class="meta">...</span>
      {/if}
    </div>
  {/each}
</Card>

<style>
  @reference "tailwindcss";
  .label-info {
    @apply text-[10px] tracking-widest;
    color: var(--color-info);
  }
  .meta {
    @apply text-[10px] flex items-center gap-1;
    color: var(--color-text-dim);
  }
  .meta-danger {
    @apply text-[10px] flex items-center gap-1;
    color: var(--color-danger);
  }
  .step-row {
    @apply flex items-center gap-2 py-1;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .step-row:last-child { border-bottom: none; }
  .text-small {
    @apply text-xs leading-relaxed tracking-wider truncate;
    color: var(--color-text-muted);
  }
  .spin { display: inline-block; animation: spin 1s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
</style>
