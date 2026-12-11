<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset, ComponentSize } from '../types.js';

  export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';

  interface Props extends HTMLButtonAttributes {
    variant?: ButtonVariant;
    size?: ComponentSize;
    animation?: AnimationPreset;
    children?: Snippet;
  }

  let {
    variant = 'primary',
    size = 'md',
    animation = 'none',
    class: className = '',
    type = 'button',
    children,
    ...rest
  }: Props = $props();
</script>

<button
  {type}
  class="ui-btn ui-btn--{variant} ui-btn--{size} ui-anim--{animation} {className}"
  data-animation={animation}
  use:gsapAnimate={animation}
  {...rest}
>
  {#if children}
    {@render children()}
  {/if}
</button>

<style>
  .ui-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--ui-space-2);
    font-family: var(--ui-font-sans);
    font-weight: var(--ui-weight-semibold);
    line-height: var(--ui-leading-tight);
    border-radius: var(--ui-radius-md);
    border: 1px solid transparent;
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--ui-duration-fast) var(--ui-ease-out),
      color var(--ui-duration-fast) var(--ui-ease-out),
      border-color var(--ui-duration-fast) var(--ui-ease-out),
      box-shadow var(--ui-duration-fast) var(--ui-ease-out),
      transform var(--ui-duration-fast) var(--ui-ease-snappy);
  }

  .ui-btn:focus-visible {
    outline: 2px solid var(--ui-color-ring);
    outline-offset: 2px;
  }

  .ui-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  .ui-btn:active:not(:disabled) {
    transform: translateY(1px);
  }

  /* Sizes */
  .ui-btn--sm {
    font-size: var(--ui-text-xs);
    padding: var(--ui-space-1) var(--ui-space-3);
    min-height: var(--ui-space-8);
  }

  .ui-btn--md {
    font-size: var(--ui-text-sm);
    padding: var(--ui-space-2) var(--ui-space-4);
    min-height: var(--ui-space-10);
  }

  .ui-btn--lg {
    font-size: var(--ui-text-base);
    padding: var(--ui-space-3) var(--ui-space-6);
    min-height: var(--ui-space-12);
  }

  /* Variants */
  .ui-btn--primary {
    background-color: var(--ui-color-primary);
    color: var(--ui-color-primary-fg);
    box-shadow: var(--ui-shadow-sm);
  }

  .ui-btn--primary:hover:not(:disabled) {
    background-color: var(--ui-color-primary-hover);
    box-shadow: var(--ui-shadow-glow);
  }

  .ui-btn--secondary {
    background-color: var(--ui-color-secondary);
    color: var(--ui-color-secondary-fg);
    border-color: var(--ui-color-border);
  }

  .ui-btn--secondary:hover:not(:disabled) {
    background-color: var(--ui-color-surface-hover);
  }

  .ui-btn--outline {
    background-color: transparent;
    color: var(--ui-color-fg);
    border-color: var(--ui-color-border-strong);
  }

  .ui-btn--outline:hover:not(:disabled) {
    background-color: var(--ui-color-surface);
  }

  .ui-btn--ghost {
    background-color: transparent;
    color: var(--ui-color-fg);
  }

  .ui-btn--ghost:hover:not(:disabled) {
    background-color: var(--ui-color-surface);
  }

  .ui-btn--destructive {
    background-color: var(--ui-color-destructive);
    color: var(--ui-color-destructive-fg);
    box-shadow: var(--ui-shadow-sm);
  }

  .ui-btn--destructive:hover:not(:disabled) {
    opacity: 0.9;
  }
</style>
