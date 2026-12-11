<script lang="ts">
  import { Tabs } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import type { AnimationPreset, TabItem } from '../types.js';

  interface Props {
    items: TabItem[];
    value?: string;
    animation?: AnimationPreset;
    class?: string;
    panel: Snippet<[string]>;
  }

  let {
    items,
    value = $bindable(items[0]?.value ?? ''),
    animation = 'none',
    class: className = '',
    panel
  }: Props = $props();
</script>

<Tabs.Root bind:value class="ui-tabs {className}" data-animation={animation}>
  <Tabs.List class="ui-tabs__list">
    {#each items as item (item.value)}
      <Tabs.Trigger class="ui-tabs__trigger" value={item.value} disabled={item.disabled}>
        {item.label}
      </Tabs.Trigger>
    {/each}
  </Tabs.List>

  {#each items as item (item.value)}
    <Tabs.Content class="ui-tabs__content" value={item.value}>
      {@render panel(item.value)}
    </Tabs.Content>
  {/each}
</Tabs.Root>

<style>
  :global(.ui-tabs) {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
    width: 100%;
  }

  :global(.ui-tabs__list) {
    display: inline-flex;
    align-items: center;
    gap: var(--ui-space-1);
    padding: var(--ui-space-1);
    background-color: var(--ui-color-surface);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    width: fit-content;
  }

  :global(.ui-tabs__trigger) {
    padding: var(--ui-space-2) var(--ui-space-4);
    border: none;
    border-radius: var(--ui-radius-sm);
    background: transparent;
    color: var(--ui-color-fg-muted);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-medium);
    cursor: pointer;
    transition:
      background-color var(--ui-duration-fast) var(--ui-ease-out),
      color var(--ui-duration-fast) var(--ui-ease-out);
  }

  :global(.ui-tabs__trigger[data-state='active']) {
    background-color: var(--ui-color-bg-elevated);
    color: var(--ui-color-fg);
    box-shadow: var(--ui-shadow-sm);
  }

  :global(.ui-tabs__trigger[data-disabled]) {
    opacity: 0.45;
    cursor: not-allowed;
  }

  :global(.ui-tabs__content) {
    padding: var(--ui-space-4);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    font-size: var(--ui-text-sm);
  }
</style>
