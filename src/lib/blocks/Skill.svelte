<script lang="ts">
  /**
   * Skill — Skill 工具调用展示
   * @see Card.svelte
   */
  import { FileCode, ChevronDown, ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-svelte'
  import type { SkillData } from '../../model/types'
  import Card from './Card.svelte'
  import FileDiff from './FileDiff.svelte'
  let { data }: { data: SkillData } = $props()
  let expanded = $state(data.action === 'write')
</script>

<Card collapsible={data.action === 'write'} expanded={expanded}>
  {#snippet icon()}<FileCode size={12} style="color:var(--warning)" />{/snippet}
  {#snippet label()}
    <span class="label-warning">Skill</span>
    <code class="path">{data.name}</code>
    <span class="meta-muted">{data.action === 'read' ? '读取' : '修改'}</span>
  {/snippet}
  {#snippet headerRight()}
    {#if data.latencyMs}<span class="meta"><Clock size={9} />{data.latencyMs}ms</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  {#if data.files}{#each data.files as file}<FileDiff {file} />{/each}{/if}
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .label-warning { @apply text-[10px] tracking-widest; color: var(--color-warning); }
  .meta-muted { @apply text-[10px]; color: var(--color-text-muted); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .path { @apply text-[10px] py-0.5 px-1.5 rounded truncate; color: var(--color-text-dim); background: var(--color-bg-hover); }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
