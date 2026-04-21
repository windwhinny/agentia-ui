<script lang="ts">
  /**
   * Command — Shell 命令执行展示
   * @see Card.svelte
   */
  import { Terminal, Square, Play, Copy, Check, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-svelte'
  import type { CommandData } from '../../model/types'
  import Card from './Card.svelte'
  let { data }: { data: CommandData } = $props()
  let copied = $state(false)

  const cfg = $derived({
    running:     { b: 'border-color:rgba(106,128,144,0.15);background:rgba(106,128,144,0.05)',     l: '执行中', i: Loader2,  c: 'var(--info)' },
    success:     { b: 'border-color:rgba(122,143,122,0.15);background:rgba(122,143,122,0.05)',  l: '成功',   i: CheckCircle2, c: 'var(--success)' },
    failed:      { b: 'border-color:rgba(160,112,112,0.15);background:rgba(160,112,112,0.05)',   l: '失败',   i: XCircle,  c: 'var(--danger)' },
    interrupted: { b: 'border-color:rgba(154,143,112,0.15);background:rgba(154,143,112,0.05)',  l: '中断',   i: XCircle,  c: 'var(--warning)' },
  }[data.status])

  const StatusIcon = $derived(cfg.i)

  function doCopy() {
    navigator.clipboard.writeText(data.command)
    copied = true
    setTimeout(() => copied = false, 2000)
  }
</script>

<Card collapsible borderColor={cfg.b.split(';')[0].split(':')[1]}>
  {#snippet icon()}<Terminal size={12} style="color:var(--text-dim)" />{/snippet}
  {#snippet label()}
    <span class="meta-muted">shell</span>
    <code class="cmd">{data.command}</code>
  {/snippet}
  {#snippet headerRight()}
    {#if data.allowInterrupt && data.status === 'running'}
      <button class="action-btn"><Square size={8} />中断</button>
    {/if}
    {#if data.allowBackground && data.status === 'running'}
      <button class="action-btn action-btn-info"><Play size={8} />后台</button>
    {/if}
    {#if data.durationMs}<span class="meta"><Clock size={9} />{data.durationMs}ms</span>{/if}
    <StatusIcon size={12} style="color:{cfg.c}" />
    <button onclick={doCopy} class="icon-btn">
      {#if copied}<Check size={10} style="color:var(--success)" />{:else}<Copy size={10} style="color:var(--text-dim)" />{/if}
    </button>
  {/snippet}

  <div class="line"><span class="tts-accent">$</span> <code class="mono">{data.command}</code></div>
  {#if data.output}<div class="line"><CheckCircle2 size={11} class="mt-0.5 shrink-0" style="color:var(--success)" /><pre class="mono out">{data.output}</pre></div>{/if}
  {#if data.error}<div class="line"><XCircle size={11} class="mt-0.5 shrink-0" style="color:var(--danger)" /><pre class="mono err">{data.error}</pre></div>{/if}
</Card>

<style>
  @reference "tailwindcss";
  .meta-muted {
    @apply text-[10px];
    color: var(--color-text-muted);
  }
  .cmd {
    @apply text-[10px] py-0.5 px-1.5 rounded truncate flex-1 min-w-0;
    color: var(--color-text-dim);
    background: var(--color-bg-hover);
  }
  .action-btn {
    @apply flex items-center gap-1 rounded text-[10px] cursor-pointer py-0.5 px-1.5;
    background: none;
    border: none;
    color: var(--color-danger);
  }
  .action-btn:hover { background: rgba(255,255,255,0.05); }
  .action-btn-info { color: var(--color-info); }
  .icon-btn {
    @apply rounded cursor-pointer p-1;
    background: none;
    border: none;
  }
  .icon-btn:hover { background: var(--color-bg-hover-strong); }
  .line { @apply flex items-start gap-1.5 mb-1; }
  .line:last-child { @apply mb-0; }
  .mono { @apply font-mono text-xs leading-loose; }
  .out { @apply whitespace-pre-wrap flex-1; color: var(--color-text-muted); }
  .err { @apply whitespace-pre-wrap flex-1; color: var(--color-danger); }
  .tts-accent { color: var(--color-tts-accent); }
</style>
