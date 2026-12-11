<script lang="ts">
  import { Tooltip } from 'bits-ui';
  import type { Snippet } from 'svelte';

  interface Props {
    content: string;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delayDuration?: number;
    children: Snippet;
  }

  let { content, side = 'top', delayDuration = 180, children }: Props = $props();
</script>

<Tooltip.Provider {delayDuration}>
  <Tooltip.Root>
    <Tooltip.Trigger class="ui-tooltip__trigger">
      {@render children()}
    </Tooltip.Trigger>

    <Tooltip.Portal>
      <Tooltip.Content class="ui-tooltip__content" {side} sideOffset={6}>
        {content}
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>

<style>
  :global(.ui-tooltip__trigger) {
    background: none;
    border: none;
    padding: 0;
    display: inline-flex;
    cursor: pointer;
  }

  :global(.ui-tooltip__content) {
    z-index: var(--ui-z-tooltip);
    padding: var(--ui-space-1) var(--ui-space-3);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-xs);
    font-weight: var(--ui-weight-medium);
    background-color: var(--ui-color-fg);
    color: var(--ui-color-bg);
    border-radius: var(--ui-radius-sm);
    box-shadow: var(--ui-shadow-md);
  }
</style>
