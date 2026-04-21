<script lang="ts">
  /**
   * CodeDiff — 代码变更展示
   * @see Card.svelte
   */
  import { GitCompare, ChevronDown, ChevronRight, Plus, Minus } from 'lucide-svelte'
  import type { CodeDiffData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: CodeDiffData } = $props()
  let expanded = $state(true)
</script>

<Card collapsible expanded={expanded}>
  {#snippet icon()}<GitCompare size={12} style="color:var(--accent-brown)" />{/snippet}
  {#snippet label()}
    <span class="label-brown">代码变更</span>
    <code class="path">{data.file}</code>
  {/snippet}
  {#snippet headerRight()}
    <span class="meta-success"><Plus size={10} />{data.additions}</span>
    <span class="meta-danger"><Minus size={10} />{data.deletions}</span>
  {/snippet}

  <div class="overflow-x-auto p-0">
    <table>
      <tbody>
        {#each data.lines as line}
          <tr class={line.type}>
            <td class="ln">{line.oldLine || ''}</td>
            <td class="ln ln-border">{line.newLine || ''}</td>
            <td class="mark">{line.type === 'add' ? '+' : line.type === 'del' ? '-' : ' '}</td>
            <td class="code"><span class={line.type}>{line.content}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</Card>

<style>
  @reference "tailwindcss";
  .label-brown { @apply text-[10px] tracking-widest; color: var(--color-accent-brown); }
  .meta-success { @apply text-[10px] flex items-center gap-1; color: var(--color-success); }
  .meta-danger { @apply text-[10px] flex items-center gap-1; color: var(--color-danger); }
  .path { @apply text-[10px] truncate; color: var(--color-text-dim); }
  table { @apply w-full text-[10px]; font-family: 'JetBrains Mono', monospace; }
  .ln { @apply text-right py-0.5 px-2; width: 28px; color: var(--color-text-faint); }
  .ln-border { border-left: 1px solid var(--color-border-subtle); }
  .mark { @apply py-0.5 px-2; width: 16px; color: var(--color-text-faint); }
  .code { @apply py-0.5 px-2 whitespace-pre; }
  tr.add { background: var(--color-success-bg); }
  tr.add span { color: #88a888; }
  tr.del { background: var(--color-danger-bg); }
  tr.del span { color: #b08888; }
  tr.neutral span { color: var(--color-text-dim); }
</style>
