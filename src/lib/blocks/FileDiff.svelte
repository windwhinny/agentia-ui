<script lang="ts">
  /**
   * FileDiff — 单个文件的 Diff 展示
   *
   * 展示文件的变更统计（增/删行数）和逐行 Diff。
   * 支持展开/收起 Diff 详情。
   *
   * @prop file - 文件变更数据
   * @prop file.path - 文件路径
   * @prop file.additions - 新增行数
   * @prop file.deletions - 删除行数
   * @prop file.lines - Diff 行数组
   *
   * @example
   * ```svelte
   * <FileDiff file={{ path: 'src/auth.js', additions: 5, deletions: 2, lines: [...] }} />
   * ```
   */
  import { ChevronDown, ChevronRight, Plus, Minus } from 'lucide-svelte'
  import type { SkillFile } from '../../model/types'
  let { file }: { file: SkillFile } = $props()
  let show = $state(false)
</script>

<div class="file-diff">
  <div class="file-diff-header">
    <button onclick={() => show = !show} class="collapsible-trigger">
      {#if show}<ChevronDown size={10} />{:else}<ChevronRight size={10} />{/if}
    </button>
    <code class="path">{file.path}</code>
    <div class="flex gap-1.5">
      <span class="meta-success"><Plus size={9} />{file.additions}</span>
      <span class="meta-danger"><Minus size={9} />{file.deletions}</span>
    </div>
  </div>
  {#if show}
    <div class="diff-body">
      <table>
        <tbody>
          {#each file.lines as line}
            <tr class={line.type === 'add' ? 'add' : line.type === 'del' ? 'del' : ''}>
              <td class="ln">{line.oldLine || ''}</td>
              <td class="ln ln-border">{line.newLine || ''}</td>
              <td class="mark">{line.type === 'add' ? '+' : line.type === 'del' ? '-' : ' '}</td>
              <td class="code"><span class={line.type}>{line.content}</span></td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<style>
  @reference "tailwindcss";
.file-diff {
  @apply rounded-lg overflow-hidden mb-1.5;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
}
.file-diff:last-child {
  @apply mb-0;
}
.file-diff-header {
  @apply flex items-center gap-2 py-1.5 px-2.5;
  border-bottom: 1px solid var(--color-border-subtle);
}
.diff-body {
  @apply overflow-x-auto py-1.5 px-2.5;
}
table {
  @apply w-full text-[10px];
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
}
.ln {
  @apply text-right py-0.5 px-2;
  width: 28px;
  color: var(--color-text-faint);
}
.mark {
  @apply py-0.5 px-2;
  width: 16px;
  color: var(--color-text-faint);
}
.code {
  @apply py-0.5 px-2 whitespace-pre;
}
.add {
  background: var(--color-success-bg);
}
.add span {
  color: #88a888;
}
.del {
  background: var(--color-danger-bg);
}
.del span {
  color: #b08888;
}
.collapsible-trigger {
  @apply flex items-center gap-1.5 cursor-pointer;
  background: none;
  border: none;
  color: inherit;
}
.meta {
  @apply text-[10px] flex items-center gap-1;
  color: var(--color-text-dim);
}
.path {
  @apply text-[10px] py-0.5 px-1.5 rounded truncate;
  color: var(--color-text-dim);
  background: var(--color-bg-hover);
}
.meta-success {
  @apply text-[10px] flex items-center gap-1;
  color: var(--color-success);
}
.meta-danger {
  @apply text-[10px] flex items-center gap-1;
  color: var(--color-danger);
}
.ln-border {
  border-left: 1px solid var(--color-border-subtle);
}
</style>

