<script lang="ts">
  /**
   * Choice — 选项提问
   *
   * 向用户展示一个问题和可选答案按钮。
   *
   * @prop data - 选项数据
   * @prop data.question - 问题文本
   * @prop data.options - 选项字符串数组
   *
   * @example
   * ```ts
   * { type: 'choice', data: {
   *   question: '请选择发送方式：',
   *   options: ['发送到邮箱', '下载文件', '复制链接']
   * }
   * ```
   */
  import { HelpCircle } from 'lucide-svelte'
  import type { ChoiceData } from '../../model/types'
  let { data }: { data: ChoiceData } = $props()
</script>

<div class="choice">
  <div class="label"><HelpCircle size={12} /><span>请选择：</span></div>
  <p class="text-ui mb-2">{data.question}</p>
  <div class="options">
    {#each data.options as opt}
      <button class="choice-btn">{opt}</button>
    {/each}
  </div>
</div>

<style>
  @reference "tailwindcss";
.choice {
  @apply my-2;
}
.label {
  @apply flex items-center gap-2 text-[10px] mb-2;
  color: var(--color-warning);
}
.options {
  @apply flex flex-wrap gap-2;
}
.choice-btn {
  @apply py-1.5 px-3 rounded-lg cursor-pointer transition-all duration-150 text-sm truncate;
  border: 1px solid var(--color-border-hover);
  background: var(--color-bg-hover);
  color: var(--color-text-secondary);
}
.choice-btn:hover {
  background: var(--color-bg-hover-strong);
  border-color: var(--color-border-active);
}
.text-ui {
  @apply text-sm leading-loose tracking-wide;
  color: var(--color-text-muted);
}
</style>

