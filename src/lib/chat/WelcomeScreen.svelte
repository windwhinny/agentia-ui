<script lang="ts">
  /**
   * WelcomeScreen — 空对话欢迎页
   *
   * 展示项目名称和快捷入口对话列表。
   *
   * @example
   * ```svelte
   * <WelcomeScreen />
   * ```
   */
  import { Sparkles } from 'lucide-svelte'
  import { chatStore } from '../stores/chatStore.svelte'
  const prompts = ['分析项目日志并生成报告','重构用户认证模块','部署服务到生产环境','分析UI设计稿并搜索参考']
</script>

<div class="welcome">
  <h1>Agentia-UI</h1>
  <p>具备思考、规划、执行能力的智能助手</p>
  <div class="chips">
    {#each prompts as p}
      <button onclick={() => { const c = chatStore.conversations.find(x => x.title === p); if (c) chatStore.setActive(c.id) }}>
        <Sparkles size={16} class="shrink-0 mt-0.5" style="color:var(--tts-accent)" />
        <span>{p}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  @reference "tailwindcss";
.welcome {
  @apply flex flex-col items-center justify-center min-h-full py-12 px-4 animate-[fadeUp_0.6s_ease-out];
}
h1 {
  @apply text-[56px] font-semibold mb-4 tracking-tight leading-tight;
  color: var(--color-text-secondary);
}
p {
  @apply text-base mb-12;
  color: var(--color-text-dim);
}
.chips {
  @apply grid gap-3 w-full;
  max-width: 512px;
  grid-template-columns: 1fr;
}
@media (min-width: 640px) {
  .chips { grid-template-columns: 1fr 1fr; }
}
.chips button {
  @apply flex items-start gap-3 rounded-xl cursor-pointer transition-all duration-200 text-left;
  padding: 16px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-card);
  color: inherit;
}
.chips button:hover {
  background: var(--color-bg-hover-strong);
  border-color: rgba(255,255,255,0.1);
}
.chips span {
  @apply text-xs;
  color: var(--color-text-muted);
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

