<script lang="ts">
  /**
   * FileOperation — 文件读写操作展示
   * @see Card.svelte
   */
  import { FileText, FilePlus, Trash2, FolderOpen, CheckCircle2, XCircle } from 'lucide-svelte'
  import type { FileOperationData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: FileOperationData } = $props()
  let show = $state(!!data.content)

  const ops = {
    read:   { icon: FileText,  label: '读取', color: 'var(--info)' },
    write:  { icon: FilePlus,  label: '写入', color: 'var(--success)' },
    delete: { icon: Trash2,    label: '删除', color: 'var(--danger)' },
    list:   { icon: FolderOpen, label: '列出', color: 'var(--warning)' },
  }
  const Icon = $derived(ops[data.operation].icon)
  const opColor = $derived(ops[data.operation].color)
</script>

<Card collapsible={!!data.content} expanded={show} borderColor={opColor.replace('var(--','').replace(')','-border').replace('success','rgba(122,143,122,0.15)').replace('danger','rgba(160,112,112,0.15)').replace('info','rgba(106,128,144,0.15)').replace('warning','rgba(154,143,112,0.15)')}>
  {#snippet icon()}<Icon size={12} style="color:{opColor}" />{/snippet}
  {#snippet label()}
    <span class="meta-muted">{ops[data.operation].label}</span>
    <code class="path">{data.path}</code>
  {/snippet}
  {#snippet headerRight()}
    {#if data.size}<span class="meta">{data.size}</span>{/if}
    {#if data.status === 'success'}<CheckCircle2 size={12} style="color:var(--success)" />{:else}<XCircle size={12} style="color:var(--danger)" />{/if}
  {/snippet}

  {#if data.content}<pre class="mono">{data.content}</pre>{/if}
  {#if data.error}<p class="error-text">{data.error}</p>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .meta-muted { @apply text-[10px]; color: var(--color-text-muted); }
  .meta { @apply text-[10px] flex items-center gap-1; color: var(--color-text-dim); }
  .path { @apply text-[10px] py-0.5 px-1.5 rounded truncate; color: var(--color-text-dim); background: var(--color-bg-hover); }
  .mono { @apply font-mono text-xs leading-loose rounded-lg overflow-x-auto; color: var(--color-text-muted); background: var(--color-bg-elevated); padding: 10px; max-height: 256px; overflow-y: auto; }
  .error-text { font-size: 10px; color: var(--color-danger); }
</style>
