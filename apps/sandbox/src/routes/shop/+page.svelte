<script lang="ts">
  import { Badge, Button } from '@ui/core';
  import { SeoHead } from '@ui/seo';
  import {
    buildProductSchema,
    CartDrawer,
    CheckoutForm,
    getSampleProducts,
    ProductCard,
    type CartItem,
    type CommerceProduct,
    type ProductVariant
  } from '@ui/commerce-ui';

  const products = getSampleProducts();
  let cart = $state<CartItem[]>([]);
  let cartOpen = $state(false);
  let showCheckout = $state(false);

  const totalCount = $derived(cart.reduce((sum, i) => sum + i.quantity, 0));

  function handleAddToCart(product: CommerceProduct, variant: ProductVariant) {
    const existing = cart.find((item) => item.variantId === variant.id);
    if (existing) {
      existing.quantity += 1;
      cart = [...cart];
    } else {
      cart = [
        ...cart,
        {
          productId: product.id,
          variantId: variant.id,
          title: product.title,
          variantTitle: variant.title,
          unitPriceCents: variant.priceCents,
          currency: variant.currency,
          quantity: 1
        }
      ];
    }
  }

  function handleUpdateQty(variantId: string, delta: number) {
    cart = cart
      .map((item) =>
        item.variantId === variantId ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
  }

  function handleRemove(variantId: string) {
    cart = cart.filter((item) => item.variantId !== variantId);
  }
</script>

<SeoHead
  meta={{
    title: 'Commerce Storefront — @ui/commerce-ui',
    description: 'Medusa.js-ready Product, Cart, and Checkout UI built on @ui/tokens and @ui/core.',
    jsonLd: products.map((p) => buildProductSchema(p))
  }}
/>

<main class="shop-container">
  <header class="shop-header">
    <div>
      <a class="back-link" href="/">← Back to Sandbox</a>
      <h1>Commerce Module (@ui/commerce-ui)</h1>
      <p class="shop-sub">
        Medusa.js typed client + Product, Cart, Checkout UI + Product JSON-LD SEO.
      </p>
    </div>

    <div class="shop-actions">
      <Button variant="primary" onclick={() => (cartOpen = true)}>
        Cart <Badge variant="accent">{totalCount}</Badge>
      </Button>
    </div>
  </header>

  {#if showCheckout}
    <div class="checkout-wrap">
      <CheckoutForm
        items={cart}
        onCancel={() => (showCheckout = false)}
        onSubmit={() => {
          cart = [];
        }}
      />
    </div>
  {:else}
    <div class="product-grid">
      {#each products as product (product.id)}
        <ProductCard {product} onAddToCart={handleAddToCart} />
      {/each}
    </div>
  {/if}
</main>

<CartDrawer
  bind:open={cartOpen}
  items={cart}
  onUpdateQty={handleUpdateQty}
  onRemove={handleRemove}
  onCheckout={() => (showCheckout = true)}
/>

<style>
  .shop-container {
    max-width: 1080px;
    margin: 0 auto;
    padding: var(--ui-space-10) var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-8);
  }

  .shop-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: var(--ui-space-4);
    padding-bottom: var(--ui-space-6);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .back-link {
    display: inline-block;
    margin-bottom: var(--ui-space-2);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-primary);
    text-decoration: none;
  }

  .shop-sub {
    color: var(--ui-color-fg-muted);
    margin-top: var(--ui-space-1);
  }

  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: var(--ui-space-5);
  }

  .checkout-wrap {
    max-width: 520px;
    margin: 0 auto;
    width: 100%;
  }
</style>
