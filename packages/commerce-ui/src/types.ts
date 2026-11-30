export interface ProductVariant {
  id: string;
  title: string;
  priceCents: number;
  currency: string;
  inStock: boolean;
}

export interface CommerceProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  badge?: string;
  category: string;
  variants: ProductVariant[];
  // Product-level SEO fields (Part 4 + SEO)
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  variantTitle: string;
  unitPriceCents: number;
  currency: string;
  quantity: number;
}

export interface CheckoutDetails {
  email: string;
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
}

export function formatPrice(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(cents / 100);
}
