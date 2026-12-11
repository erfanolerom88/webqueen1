<script lang="ts">
  import type { Snippet } from 'svelte';
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset } from '../types.js';

  export type CardVariant = 'elevated' | 'subtle' | 'outline';

  interface Props {
    variant?: CardVariant;
    animation?: AnimationPreset;
    class?: string;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  }

  let {
    variant = 'elevated',
    animation = 'none',
    class: className = '',
    header,
    footer,
    children
  }: Props = $props();
</script>

<div
  class="ui-card ui-card--{variant} {className}"
  data-animation={animation}
  use:gsapAnimate={animation}
>
  {#if header}
    <div class="ui-card__header">
      {@render header()}
    </div>
  {/if}

  {#if children}
    <div class="ui-card__body">
      {@render children()}
    </div>
  {/if}

  {#if footer}
    <div class="ui-card__footer">
      {@render footer()}
    </div>
  {/if}
</div>

<style>
  .ui-card {
    display: flex;
    flex-direction: column;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    overflow: hidden;
    transition:
      border-color var(--ui-duration-fast) var(--ui-ease-out),
      box-shadow var(--ui-duration-fast) var(--ui-ease-out);
  }

  .ui-card--elevated {
    background-color: var(--ui-color-bg-elevated);
    box-shadow: var(--ui-shadow-md);
  }

  .ui-card--subtle {
    background-color: var(--ui-color-bg-subtle);
    box-shadow: var(--ui-shadow-none);
  }

  .ui-card--outline {
    background-color: transparent;
    border-color: var(--ui-color-border-strong);
  }

  .ui-card__header {
    padding: var(--ui-space-4) var(--ui-space-5);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .ui-card__body {
    padding: var(--ui-space-5);
    flex: 1;
  }

  .ui-card__footer {
    padding: var(--ui-space-4) var(--ui-space-5);
    border-top: 1px solid var(--ui-color-border);
    background-color: var(--ui-color-bg-subtle);
  }
</style>
