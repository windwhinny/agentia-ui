<script lang="ts">
  /**
   * BlockRenderer — 动态渲染 Agent 交互块
   *
   * 根据 block.type 自动映射到对应的 Block 组件。
   * 新增 Block 类型时，需在 components 字典中注册映射。
   *
   * @example
   * ```svelte
   * {#each message.blocks as block}
   *   <BlockRenderer {block} />
   * {/each}
   * ```
   */
  import type { MessageBlock } from '../../model/types'
  import Reasoning from './Reasoning.svelte'
  import ExecutionPlan from './ExecutionPlan.svelte'
  import Command from './Command.svelte'
  import FileOperation from './FileOperation.svelte'
  import Media from './Media.svelte'
  import Memory from './Memory.svelte'
  import Choice from './Choice.svelte'
  import Skill from './Skill.svelte'
  import Mcp from './Mcp.svelte'
  import Search from './Search.svelte'
  import Vision from './Vision.svelte'
  import ServerStatus from './ServerStatus.svelte'
  import CodeDiff from './CodeDiff.svelte'
  import Interrupt from './Interrupt.svelte'
  import ToolCall from './ToolCall.svelte'

  /** 要渲染的 MessageBlock */
  let { block }: { block: MessageBlock } = $props()

  const components: Record<string, any> = {
    reasoning: Reasoning,
    execution_plan: ExecutionPlan,
    command: Command,
    file_operation: FileOperation,
    media: Media,
    memory: Memory,
    choice: Choice,
    skill: Skill,
    mcp: Mcp,
    search: Search,
    vision: Vision,
    server_status: ServerStatus,
    code_diff: CodeDiff,
    interrupt: Interrupt,
    tool_call: ToolCall,
  }

  const Cmp = $derived(components[block.type])
</script>

{#if Cmp}
  <Cmp data={block.data} />
{/if}
<style>
  @reference "tailwindcss";
/* BlockRenderer uses no custom styles */
</style>
