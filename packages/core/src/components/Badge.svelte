<script lang="ts">
  import type { Snippet } from 'svelte';
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset } from '../types.js';

  export type BadgeVariant =
    | 'default'
    | 'primary'
    | 'accent'
    | 'success'
    | 'warning'
    | 'destructive'
    | 'outline';

  interface Props {
    variant?: BadgeVariant;
    animation?: AnimationPreset;
    class?: string;
    children?: Snippet;
  }

  let { variant = 'default', animation = 'none', class: className = '', children }: Props =
    $props();
</script>

<span
  class="ui-badge ui-badge--{variant} {className}"
  data-animation={animation}
  use:gsapAnimate={animation}
>
  {#if children}
    {@render children()}
  {/if}
</span>

<style>
  .ui-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--ui-space-1);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-xs);
    font-weight: var(--ui-weight-semibold);
    line-height: var(--ui-leading-tight);
    padding: var(--ui-space-1) var(--ui-space-2);
    border-radius: var(--ui-radius-full);
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .ui-badge--default {
    background-color: var(--ui-color-surface);
    color: var(--ui-color-fg);
    border-color: var(--ui-color-border);
  }

  .ui-badge--primary {
    background-color: var(--ui-color-primary);
    color: var(--ui-color-primary-fg);
  }

  .ui-badge--accent {
    background-color: var(--ui-color-accent);
    color: var(--ui-color-accent-fg);
  }

  .ui-badge--success {
    background-color: var(--ui-color-success);
    color: var(--ui-color-primary-fg);
  }

  .ui-badge--warning {
    background-color: var(--ui-color-warning);
    color: var(--ui-color-primary-fg);
  }

  .ui-badge--destructive {
    background-color: var(--ui-color-destructive);
    color: var(--ui-color-destructive-fg);
  }

  .ui-badge--outline {
    background-color: transparent;
    color: var(--ui-color-fg-muted);
    border-color: var(--ui-color-border-strong);
  }
</style>
