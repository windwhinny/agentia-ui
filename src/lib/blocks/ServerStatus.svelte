<script lang="ts">
  /**
   * ServerStatus — 服务器连接状态展示
   *
   * 展示连接/断开/重连/API异常等状态变化。
   *
   * @prop data - 状态数据
   * @prop data.type - 'connected' | 'disconnected' | 'reconnecting' | 'api_error'
   * @prop data.message - 状态描述
   * @prop data.timestamp - 状态变化时间
   * @prop data.retryCount - 重试次数（可选）
   * @prop data.errorCode - 错误码（可选）
   *
   * @example
   * ```ts
   * { type: 'server_status', data: {
   *   type: 'disconnected', message: '与服务器连接断开', timestamp: '08:32:15'
   * }}
   * ```
   */
  import { Wifi, WifiOff, RefreshCw, AlertTriangle } from 'lucide-svelte'
  import type { ServerStatusData } from '../../model/types'
  let { data }: { data: ServerStatusData } = $props()

  const cfg = $derived({
    connected:    { icon: Wifi,         cls: 'status-conn',    dot: 'dot-conn',   l: '已连接' },
    disconnected: { icon: WifiOff,      cls: 'status-disc',    dot: 'dot-disc',   l: '已断开' },
    reconnecting: { icon: RefreshCw,    cls: 'status-reconn',  dot: 'dot-reconn', l: '重连中' },
    api_error:    { icon: AlertTriangle, cls: 'status-error',   dot: '',           l: 'API 异常' },
  }[data.type])

  const Icon = $derived(cfg.icon)
</script>

<div class="status-row {cfg.cls}">
  <div class="flex items-center gap-2 flex-1">
    {#if data.type !== 'api_error'}<div class={cfg.dot}></div>{/if}
    <Icon size={12} class="status-icon" />
    <span class="status-label">{cfg.l}</span>
    <span class="meta">{data.message}</span>
  </div>
  <span class="meta shrink-0">{data.timestamp}</span>
</div>
{#if data.retryCount !== undefined && data.retryCount > 0}<p class="meta mt-1 ml-5">重试次数: {data.retryCount}</p>{/if}
{#if data.errorCode}<p class="meta-danger mt-1 ml-5">错误码: {data.errorCode}</p>{/if}

<style>
  @reference "tailwindcss";
.status-row {
  @apply flex items-center gap-2 rounded-[10px] my-2;
  padding: 10px;
}
.status-conn {
  border: 1px solid rgba(122,143,122,0.15);
  background: rgba(122,143,122,0.05);
}
.status-disc {
  border: 1px solid rgba(160,112,112,0.15);
  background: rgba(160,112,112,0.05);
}
.status-reconn {
  border: 1px solid rgba(154,143,112,0.15);
  background: rgba(154,143,112,0.05);
}
.status-error {
  border: 1px solid rgba(144,120,88,0.15);
  background: rgba(144,120,88,0.05);
}
.status-icon {
  @apply shrink-0;
  color: inherit;
}
.status-label {
  @apply text-xs font-medium;
  color: inherit;
}
.status-conn .status-icon   { color: var(--color-success); }
.status-conn .status-label  { color: var(--color-success); }
.status-disc .status-icon   { color: var(--color-danger); }
.status-disc .status-label  { color: var(--color-danger); }
.status-reconn .status-icon { color: var(--color-warning); }
.status-reconn .status-label{ color: var(--color-warning); }
.status-error .status-icon  { color: var(--color-accent-brown); }
.status-error .status-label { color: var(--color-accent-brown); }
.meta {
  @apply text-[10px] truncate;
  color: var(--color-text-dim);
}
.dot-conn {
  @apply w-2 h-2 rounded-full;
  background: var(--color-success);
  box-shadow: 0 0 4px rgba(122,143,122,0.2);
}
.dot-disc {
  @apply w-2 h-2 rounded-full;
  background: var(--color-danger);
  box-shadow: 0 0 4px rgba(160,112,112,0.2);
}
.dot-reconn {
  @apply w-2 h-2 rounded-full;
  background: var(--color-warning);
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
</style>
