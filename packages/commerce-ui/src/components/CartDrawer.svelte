<script lang="ts">
  import { Badge, Button, Dialog } from '@ui/core';
  import { formatPrice, type CartItem } from '../types.js';

  interface Props {
    open?: boolean;
    items: CartItem[];
    onUpdateQty?: (variantId: string, delta: number) => void;
    onRemove?: (variantId: string) => void;
    onCheckout?: () => void;
  }

  let { open = $bindable(false), items, onUpdateQty, onRemove, onCheckout }: Props = $props();

  const subtotalCents = $derived(
    items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0)
  );
  const totalCount = $derived(items.reduce((sum, item) => sum + item.quantity, 0));
</script>

<Dialog
  bind:open
  title="Your Cart ({totalCount})"
  description="Review items before proceeding to checkout."
>
  {#if items.length === 0}
    <p class="cart-empty">Your cart is empty. Add a product to get started.</p>
  {:else}
    <div class="cart-list">
      {#each items as item (item.variantId)}
        <div class="cart-row">
          <div class="cart-row__info">
            <strong>{item.title}</strong>
            <div class="cart-row__meta">
              <Badge variant="outline">{item.variantTitle}</Badge>
              <span>{formatPrice(item.unitPriceCents, item.currency)}</span>
            </div>
          </div>

          <div class="cart-row__controls">
            <Button variant="outline" size="sm" onclick={() => onUpdateQty?.(item.variantId, -1)}>
              −
            </Button>
            <span class="cart-qty">{item.quantity}</span>
            <Button variant="outline" size="sm" onclick={() => onUpdateQty?.(item.variantId, 1)}>
              +
            </Button>
            <Button variant="ghost" size="sm" onclick={() => onRemove?.(item.variantId)}>✕</Button>
          </div>
        </div>
      {/each}
    </div>

    <div class="cart-total">
      <span>Subtotal</span>
      <strong>{formatPrice(subtotalCents, items[0]?.currency ?? 'USD')}</strong>
    </div>
  {/if}

  {#snippet footer()}
    <Button variant="ghost" size="sm" onclick={() => (open = false)}>Continue Shopping</Button>
    <Button
      variant="primary"
      size="sm"
      disabled={items.length === 0}
      onclick={() => {
        open = false;
        onCheckout?.();
      }}
    >
      Proceed to Checkout
    </Button>
  {/snippet}
</Dialog>

<style>
  .cart-empty {
    color: var(--ui-color-fg-muted);
    padding: var(--ui-space-4) 0;
  }

  .cart-list {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .cart-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--ui-space-3);
    padding-bottom: var(--ui-space-3);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .cart-row__info {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
  }

  .cart-row__meta {
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .cart-row__controls {
    display: flex;
    align-items: center;
    gap: var(--ui-space-1);
  }

  .cart-qty {
    min-width: 24px;
    text-align: center;
    font-weight: var(--ui-weight-semibold);
  }

  .cart-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: var(--ui-space-3);
    font-size: var(--ui-text-base);
  }
</style>
