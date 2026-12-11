<script lang="ts">
  import { Badge, Button, Card, Input } from '@ui/core';
  import { formatPrice, type CartItem, type CheckoutDetails } from '../types.js';

  interface Props {
    items: CartItem[];
    onSubmit?: (details: CheckoutDetails) => void;
    onCancel?: () => void;
  }

  let { items, onSubmit, onCancel }: Props = $props();

  let email = $state('');
  let fullName = $state('');
  let address = $state('');
  let city = $state('');
  let postalCode = $state('');
  let submitted = $state(false);

  const subtotalCents = $derived(
    items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0)
  );

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    submitted = true;
    onSubmit?.({ email, fullName, address, city, postalCode });
  }
</script>

<Card variant="elevated">
  {#snippet header()}
    <div class="co-head">
      <strong>Checkout</strong>
      <Badge variant="primary">Medusa Store API</Badge>
    </div>
  {/snippet}

  {#if submitted}
    <div class="co-success">
      <Badge variant="success">Order Placed</Badge>
      <p>
        Confirmation sent to <strong>{email || 'your email'}</strong>. Total charged:{' '}
        <strong>{formatPrice(subtotalCents, items[0]?.currency ?? 'USD')}</strong>.
      </p>
    </div>
  {:else}
    <form class="co-form" onsubmit={handleSubmit}>
      <Input label="Email" type="email" required placeholder="alex@company.com" bind:value={email} />
      <Input label="Full Name" required placeholder="Alex Rivera" bind:value={fullName} />
      <Input label="Shipping Address" required placeholder="123 Studio Ave" bind:value={address} />
      <div class="co-row">
        <Input label="City" required placeholder="Istanbul" bind:value={city} />
        <Input label="Postal Code" required placeholder="34000" bind:value={postalCode} />
      </div>

      <div class="co-summary">
        <span>Order Total ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
        <strong>{formatPrice(subtotalCents, items[0]?.currency ?? 'USD')}</strong>
      </div>

      <div class="co-actions">
        {#if onCancel}
          <Button variant="ghost" onclick={onCancel}>Back</Button>
        {/if}
        <Button type="submit" variant="primary" disabled={items.length === 0}>
          Place Order
        </Button>
      </div>
    </form>
  {/if}
</Card>

<style>
  .co-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .co-form {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
  }

  .co-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--ui-space-3);
  }

  .co-summary {
    display: flex;
    justify-content: space-between;
    padding: var(--ui-space-3) 0;
    border-top: 1px solid var(--ui-color-border);
    border-bottom: 1px solid var(--ui-color-border);
    font-size: var(--ui-text-sm);
  }

  .co-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--ui-space-2);
  }

  .co-success {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
    font-size: var(--ui-text-sm);
  }
</style>
