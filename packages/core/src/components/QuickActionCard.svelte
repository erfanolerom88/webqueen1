<script lang="ts">
  /**
   * Combo Component Example — Copy-Paste Merge Pattern (§5)
   *
   * Composes Card + Badge + Button + Tooltip + Dialog directly inside packages/core.
   * No CLI, no generator, no registration step — inherits all @ui/tokens theming automatically.
   */
  import Card from './Card.svelte';
  import Badge, { type BadgeVariant } from './Badge.svelte';
  import Button from './Button.svelte';
  import Tooltip from './Tooltip.svelte';
  import Dialog from './Dialog.svelte';

  interface Props {
    title: string;
    description: string;
    statusLabel?: string;
    statusVariant?: BadgeVariant;
    actionLabel?: string;
    tooltipText?: string;
    onConfirm?: () => void;
  }

  let {
    title,
    description,
    statusLabel = 'Ready',
    statusVariant = 'success',
    actionLabel = 'Configure',
    tooltipText = 'Open quick configuration dialog',
    onConfirm
  }: Props = $props();

  let dialogOpen = $state(false);

  function handleConfirm() {
    onConfirm?.();
    dialogOpen = false;
  }
</script>

<Card variant="elevated">
  {#snippet header()}
    <div class="qa-card__header">
      <h3 class="qa-card__title">{title}</h3>
      <Badge variant={statusVariant}>{statusLabel}</Badge>
    </div>
  {/snippet}

  <p class="qa-card__desc">{description}</p>

  {#snippet footer()}
    <div class="qa-card__footer">
      <Tooltip content={tooltipText}>
        <Button variant="primary" size="sm" onclick={() => (dialogOpen = true)}>
          {actionLabel}
        </Button>
      </Tooltip>
    </div>
  {/snippet}
</Card>

<Dialog
  bind:open={dialogOpen}
  title={title}
  description="Confirm action for this composed component."
>
  <p>
    This dialog is composed directly inside <code>QuickActionCard.svelte</code> alongside
    <code>Card</code>, <code>Badge</code>, <code>Button</code>, and <code>Tooltip</code>.
  </p>

  {#snippet footer()}
    <Button variant="ghost" size="sm" onclick={() => (dialogOpen = false)}>Cancel</Button>
    <Button variant="primary" size="sm" onclick={handleConfirm}>Confirm</Button>
  {/snippet}
</Dialog>

<style>
  .qa-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ui-space-3);
  }

  .qa-card__title {
    font-size: var(--ui-text-base);
    font-weight: var(--ui-weight-semibold);
    color: var(--ui-color-fg);
  }

  .qa-card__desc {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
    line-height: var(--ui-leading-relaxed);
  }

  .qa-card__footer {
    display: flex;
    justify-content: flex-end;
  }
</style>
