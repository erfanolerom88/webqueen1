<script lang="ts">
  import { Select } from 'bits-ui';
  import type { AnimationPreset, SelectOption } from '../types.js';

  interface Props {
    options: SelectOption[];
    value?: string;
    placeholder?: string;
    label?: string;
    disabled?: boolean;
    animation?: AnimationPreset;
    class?: string;
  }

  let {
    options,
    value = $bindable(''),
    placeholder = 'Select an option...',
    label,
    disabled = false,
    animation = 'none',
    class: className = ''
  }: Props = $props();

  const selectedLabel = $derived(
    options.find((opt) => opt.value === value)?.label ?? placeholder
  );
</script>

<div class="ui-select-field {className}" data-animation={animation}>
  {#if label}
    <span class="ui-select__label">{label}</span>
  {/if}

  <Select.Root type="single" bind:value {disabled}>
    <Select.Trigger class="ui-select__trigger">
      <span class:ui-select__placeholder={!value}>{selectedLabel}</span>
      <span class="ui-select__chevron" aria-hidden="true">▾</span>
    </Select.Trigger>

    <Select.Portal>
      <Select.Content class="ui-select__content" sideOffset={6}>
        <Select.Viewport class="ui-select__viewport">
          {#each options as opt (opt.value)}
            <Select.Item
              class="ui-select__item"
              value={opt.value}
              label={opt.label}
              disabled={opt.disabled}
            >
              {#snippet children({ selected })}
                <span>{opt.label}</span>
                {#if selected}
                  <span class="ui-select__check" aria-hidden="true">✓</span>
                {/if}
              {/snippet}
            </Select.Item>
          {/each}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
</div>

<style>
  .ui-select-field {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
    width: 100%;
  }

  .ui-select__label {
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-medium);
    color: var(--ui-color-fg);
  }

  :global(.ui-select__trigger) {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ui-space-2);
    width: 100%;
    min-height: var(--ui-space-10);
    padding: var(--ui-space-2) var(--ui-space-3);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-md);
    cursor: pointer;
    transition: border-color var(--ui-duration-fast) var(--ui-ease-out);
  }

  :global(.ui-select__trigger:focus-visible) {
    outline: 2px solid var(--ui-color-ring);
    outline-offset: 2px;
  }

  :global(.ui-select__trigger[data-disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .ui-select__placeholder {
    color: var(--ui-color-fg-subtle);
  }

  .ui-select__chevron {
    color: var(--ui-color-fg-muted);
    font-size: var(--ui-text-xs);
  }

  :global(.ui-select__content) {
    z-index: var(--ui-z-popover);
    min-width: var(--bits-select-anchor-width);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    box-shadow: var(--ui-shadow-lg);
    padding: var(--ui-space-1);
  }

  :global(.ui-select__item) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--ui-space-2) var(--ui-space-3);
    border-radius: var(--ui-radius-sm);
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg);
    cursor: pointer;
    outline: none;
  }

  :global(.ui-select__item[data-highlighted]) {
    background-color: var(--ui-color-surface);
  }

  :global(.ui-select__item[data-disabled]) {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ui-select__check {
    color: var(--ui-color-primary);
    font-weight: var(--ui-weight-bold);
  }
</style>
