<script lang="ts">
  import { Badge, Button, Card } from '@ui/core';
  import { formatPrice, type CommerceProduct, type ProductVariant } from '../types.js';

  interface Props {
    product: CommerceProduct;
    onAddToCart?: (product: CommerceProduct, variant: ProductVariant) => void;
  }

  let { product, onAddToCart }: Props = $props();

  let selectedVariantId = $state<string | null>(null);
  const activeVariant = $derived(
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]
  );
</script>

<Card variant="elevated" animation="slide-up">
  {#snippet header()}
    <div class="pc-head">
      <div>
        <span class="pc-cat">{product.category}</span>
        <h3 class="pc-title">{product.title}</h3>
      </div>
      {#if product.badge}
        <Badge variant="primary">{product.badge}</Badge>
      {/if}
    </div>
  {/snippet}

  <div class="pc-body">
    <p class="pc-desc">{product.description}</p>

    {#if product.variants.length > 1}
      <div class="pc-variants">
        {#each product.variants as v (v.id)}
          <Button
            variant={activeVariant?.id === v.id ? 'primary' : 'outline'}
            size="sm"
            onclick={() => (selectedVariantId = v.id)}
          >
            {v.title}
          </Button>
        {/each}
      </div>
    {/if}
  </div>

  {#snippet footer()}
    <div class="pc-footer">
      <strong class="pc-price">
        {activeVariant ? formatPrice(activeVariant.priceCents, activeVariant.currency) : '—'}
      </strong>
      <Button
        variant="primary"
        size="sm"
        disabled={!activeVariant?.inStock}
        onclick={() => activeVariant && onAddToCart?.(product, activeVariant)}
      >
        {activeVariant?.inStock ? 'Add to Cart' : 'Out of Stock'}
      </Button>
    </div>
  {/snippet}
</Card>

<style>
  .pc-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--ui-space-3);
  }

  .pc-cat {
    font-size: var(--ui-text-xs);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ui-color-fg-subtle);
  }

  .pc-title {
    font-size: var(--ui-text-base);
    font-weight: var(--ui-weight-semibold);
    color: var(--ui-color-fg);
  }

  .pc-body {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
  }

  .pc-desc {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
    line-height: var(--ui-leading-relaxed);
  }

  .pc-variants {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-2);
  }

  .pc-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .pc-price {
    font-size: var(--ui-text-lg);
    color: var(--ui-color-fg);
  }
</style>
