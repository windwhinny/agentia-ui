<script lang="ts">
  /**
   * Media — 图片网格与文件列表展示
   *
   * 图片按数量自动选择 1/2/3/4+ 网格布局（最大 400x400）。
   * 文件显示为可下载卡片。
   *
   * @prop data - 媒体数据
   * @prop data.items - 媒体项数组（image | file）
   *
   * @example
   * ```ts
   * { type: 'media', data: {
   *   items: [
   *     { type: 'image', name: 'screenshot.png', size: '2.4 MB' },
   *     { type: 'file', name: 'report.pdf', size: '5.6 MB', mimeType: 'application/pdf' },
   *   ]
   * }
   * ```
   */
  import { File, Download, ExternalLink, FileImage } from 'lucide-svelte'
  import type { MediaData } from '../../model/types'
  let { data }: { data: MediaData } = $props()

  const images = $derived(data.items.filter(i => i.type === 'image'))
  const files = $derived(data.items.filter(i => i.type === 'file'))
  const MAX = 400
</script>

<div class="media">
  {#if images.length > 0}
    {#if images.length === 1}
      <div class="ig1"><div class="cell ig1-cell"><FileImage size={20} style="color:var(--text-faint)" /><span class="iname">{images[0].name}</span></div></div>
    {:else if images.length === 2}
      <div class="ig2">
        {#each images as img}<div class="cell media-cell-200"><FileImage size={20} style="color:var(--text-faint)" /><span class="iname">{img.name}</span></div>{/each}
      </div>
    {:else if images.length === 3}
      <div class="ig3">
        <div class="cell media-cell-200"><FileImage size={20} style="color:var(--text-faint)" /><span class="iname">{images[0].name}</span></div>
        <div class="ig3r">
          {#each images.slice(1) as img}<div class="cell"><FileImage size={20} style="color:var(--text-faint)" /><span class="iname">{img.name}</span></div>{/each}
        </div>
      </div>
    {:else}
      <div class="ig4">
        {#each images.slice(0, 4) as img, i}
          <div class="cell media-cell-200-200">
            <FileImage size={20} style="color:var(--text-faint)" /><span class="iname">{img.name}</span>
            {#if i === 3 && images.length > 4}<div class="overlay">+{images.length - 4}</div>{/if}
          </div>
        {/each}
      </div>
    {/if}
  {/if}

  {#each files as item}
    <div class="file-row">
      <div class="file-icon"><File size={18} style="color:var(--info)" /></div>
      <div class="file-info">
        <p class="fname">{item.name}</p>
        <div class="fmeta">
          {#if item.size}<span>{item.size}</span>{/if}
          {#if item.mimeType}<span class="text-faint">{item.mimeType}</span>{/if}
        </div>
      </div>
      <div class="fact">
        <button class="ibtn"><Download size={14} style="color:var(--text-dim)" /></button>
        {#if item.url}<button class="ibtn"><ExternalLink size={14} style="color:var(--text-dim)" /></button>{/if}
      </div>
    </div>
  {/each}
</div>

<style>
  @reference "tailwindcss";
.media {
  @apply flex flex-col gap-2 my-2;
}
.cell {
  @apply rounded-lg overflow-hidden flex flex-col items-center justify-center cursor-pointer relative gap-1 p-2;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-hover);
}
.cell:hover {
  background: var(--color-bg-hover-strong);
}
.ig1 {
  max-width: 400px;
  max-height: 400px;
}
.ig1 .cell {
  aspect-ratio: 1 / 1;
}
.ig2 {
  @apply flex gap-1;
  max-width: 400px;
  max-height: 400px;
}
.ig3 {
  @apply flex gap-1;
  width: 400px;
  height: 400px;
}
.ig3r {
  @apply flex flex-col gap-1;
  width: 200px;
  height: 400px;
}
.ig3r .cell {
  @apply flex-1;
}
.ig4 {
  @apply grid grid-cols-2 gap-1;
  width: 400px;
  height: 400px;
}
.iname {
  @apply text-[10px] text-center;
  color: var(--color-text-faint);
}
.overlay {
  @apply absolute inset-0 flex items-center justify-center text-[22px] font-medium;
  background: rgba(0,0,0,0.6);
  color: var(--color-text-muted);
}
.file-row {
  @apply flex items-center gap-3 rounded-xl;
  padding: 12px;
  border: 1px solid var(--color-info-border);
  background: var(--color-info-bg);
}
.file-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center shrink-0;
  background: var(--color-bg-hover);
}
.file-info {
  @apply flex-1 min-w-0;
}
.fname {
  @apply text-xs truncate;
  color: var(--color-text-muted);
}
.fmeta {
  @apply flex gap-2 mt-0.5;
}
.fmeta span {
  @apply text-[10px];
  color: var(--color-text-dim);
}
.fact {
  @apply flex gap-1 shrink-0;
}
.ibtn {
  @apply rounded-lg cursor-pointer p-1.5;
  background: none;
  border: none;
}
.ibtn:hover {
  background: rgba(255,255,255,0.05);
}
.ig1-cell {
  max-height: 400px;
}
.media-cell-200 {
  width: 200px;
  height: 400px;
}
.media-cell-200-200 {
  width: 200px;
  height: 200px;
}
.text-faint {
  color: var(--color-text-faint);
}
</style>