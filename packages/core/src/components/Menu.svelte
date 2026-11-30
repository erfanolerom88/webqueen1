<script lang="ts">
  import { DropdownMenu } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import type { MenuItem } from '../types.js';

  interface Props {
    items: MenuItem[];
    align?: 'start' | 'center' | 'end';
    trigger: Snippet;
  }

  let { items, align = 'start', trigger }: Props = $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger class="ui-menu__trigger">
    {@render trigger()}
  </DropdownMenu.Trigger>

  <DropdownMenu.Portal>
    <DropdownMenu.Content class="ui-menu__content" {align} sideOffset={6}>
      {#each items as item (item.id)}
        <DropdownMenu.Item
          class="ui-menu__item {item.destructive ? 'ui-menu__item--destructive' : ''}"
          disabled={item.disabled}
          onSelect={() => item.onSelect?.()}
        >
          {item.label}
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>

<style>
  :global(.ui-menu__trigger) {
    background: none;
    border: none;
    padding: 0;
    display: inline-flex;
    cursor: pointer;
  }

  :global(.ui-menu__content) {
    z-index: var(--ui-z-dropdown);
    min-width: 180px;
    padding: var(--ui-space-1);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    box-shadow: var(--ui-shadow-lg);
  }

  :global(.ui-menu__item) {
    display: flex;
    align-items: center;
    padding: var(--ui-space-2) var(--ui-space-3);
    border-radius: var(--ui-radius-sm);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg);
    cursor: pointer;
    outline: none;
  }

  :global(.ui-menu__item[data-highlighted]) {
    background-color: var(--ui-color-surface);
  }

  :global(.ui-menu__item--destructive) {
    color: var(--ui-color-destructive);
  }

  :global(.ui-menu__item[data-disabled]) {
    opacity: 0.45;
    cursor: not-allowed;
  }
</style>
