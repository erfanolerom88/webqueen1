<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import type { AnimationPreset, ComponentSize } from '../types.js';

  interface Props extends Omit<HTMLInputAttributes, 'size'> {
    label?: string;
    hint?: string;
    error?: string;
    size?: ComponentSize;
    animation?: AnimationPreset;
    value?: string;
  }

  let {
    label,
    hint,
    error,
    size = 'md',
    animation = 'none',
    value = $bindable(''),
    id,
    class: className = '',
    ...rest
  }: Props = $props();

  const fallbackId = `ui-input-${Math.random().toString(36).slice(2, 8)}`;
  const inputId = $derived(id ?? fallbackId);
</script>

<div class="ui-field {className}" data-animation={animation}>
  {#if label}
    <label class="ui-field__label" for={inputId}>{label}</label>
  {/if}

  <input
    id={inputId}
    bind:value
    class="ui-input ui-input--{size}"
    class:ui-input--error={Boolean(error)}
    aria-invalid={Boolean(error)}
    {...rest}
  />

  {#if error}
    <p class="ui-field__error" role="alert">{error}</p>
  {:else if hint}
    <p class="ui-field__hint">{hint}</p>
  {/if}
</div>

<style>
  .ui-field {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
    width: 100%;
  }

  .ui-field__label {
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-medium);
    color: var(--ui-color-fg);
  }

  .ui-input {
    width: 100%;
    font-family: var(--ui-font-sans);
    color: var(--ui-color-fg);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-md);
    transition:
      border-color var(--ui-duration-fast) var(--ui-ease-out),
      box-shadow var(--ui-duration-fast) var(--ui-ease-out);
  }

  .ui-input::placeholder {
    color: var(--ui-color-fg-subtle);
  }

  .ui-input:focus {
    outline: none;
    border-color: var(--ui-color-ring);
    box-shadow: 0 0 0 2px var(--ui-color-ring);
  }

  .ui-input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background-color: var(--ui-color-surface);
  }

  .ui-input--error {
    border-color: var(--ui-color-destructive);
  }

  .ui-input--sm {
    font-size: var(--ui-text-xs);
    padding: var(--ui-space-1) var(--ui-space-3);
    min-height: var(--ui-space-8);
  }

  .ui-input--md {
    font-size: var(--ui-text-sm);
    padding: var(--ui-space-2) var(--ui-space-3);
    min-height: var(--ui-space-10);
  }

  .ui-input--lg {
    font-size: var(--ui-text-base);
    padding: var(--ui-space-3) var(--ui-space-4);
    min-height: var(--ui-space-12);
  }

  .ui-field__hint {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .ui-field__error {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-destructive);
  }
</style>
