export { createMedusaClient, getSampleProducts } from './medusa-client.js';
export type { MedusaClientConfig } from './medusa-client.js';

export { buildProductSchema } from './seo.js';

export { default as ProductCard } from './components/ProductCard.svelte';
export { default as CartDrawer } from './components/CartDrawer.svelte';
export { default as CheckoutForm } from './components/CheckoutForm.svelte';

export { formatPrice } from './types.js';
export type {
  ProductVariant,
  CommerceProduct,
  CartItem,
  CheckoutDetails
} from './types.js';
