<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import type { AnimationPreset } from '../types.js';

  interface Props {
    open?: boolean;
    title: string;
    description?: string;
    animation?: AnimationPreset;
    trigger?: Snippet;
    children?: Snippet;
    footer?: Snippet;
  }

  let {
    open = $bindable(false),
    title,
    description,
    animation = 'scale',
    trigger,
    children,
    footer
  }: Props = $props();
</script>

<Dialog.Root bind:open>
  {#if trigger}
    <Dialog.Trigger class="ui-dialog__trigger-reset">
      {@render trigger()}
    </Dialog.Trigger>
  {/if}

  <Dialog.Portal>
    <Dialog.Overlay class="ui-dialog__overlay" />
    <Dialog.Content class="ui-dialog__content" data-animation={animation}>
      <div class="ui-dialog__header">
        <div>
          <Dialog.Title class="ui-dialog__title">{title}</Dialog.Title>
          {#if description}
            <Dialog.Description class="ui-dialog__description">{description}</Dialog.Description>
          {/if}
        </div>
        <Dialog.Close class="ui-dialog__close" aria-label="Close dialog">✕</Dialog.Close>
      </div>

      {#if children}
        <div class="ui-dialog__body">
          {@render children()}
        </div>
      {/if}

      {#if footer}
        <div class="ui-dialog__footer">
          {@render footer()}
        </div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style>
  :global(.ui-dialog__trigger-reset) {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    display: inline-flex;
  }

  :global(.ui-dialog__overlay) {
    position: fixed;
    inset: 0;
    z-index: var(--ui-z-overlay);
    background-color: rgb(9 13 22 / 0.55);
    backdrop-filter: blur(2px);
  }

  :global(.ui-dialog__content) {
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: var(--ui-z-modal);
    width: min(92vw, 480px);
    background-color: var(--ui-color-bg-elevated);
    color: var(--ui-color-fg);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-xl);
    padding: var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
  }

  .ui-dialog__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--ui-space-4);
  }

  :global(.ui-dialog__title) {
    font-size: var(--ui-text-lg);
    font-weight: var(--ui-weight-semibold);
    color: var(--ui-color-fg);
  }

  :global(.ui-dialog__description) {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
    margin-top: var(--ui-space-1);
  }

  :global(.ui-dialog__close) {
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--ui-radius-sm);
    color: var(--ui-color-fg-muted);
    padding: var(--ui-space-1) var(--ui-space-2);
    cursor: pointer;
  }

  :global(.ui-dialog__close:hover) {
    background-color: var(--ui-color-surface);
    color: var(--ui-color-fg);
  }

  .ui-dialog__body {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg);
  }

  .ui-dialog__footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--ui-space-2);
    padding-top: var(--ui-space-3);
    border-top: 1px solid var(--ui-color-border);
  }
</style>
