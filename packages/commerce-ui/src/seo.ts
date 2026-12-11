import type { JsonLdObject } from '@ui/seo';
import type { CommerceProduct } from './types.js';

/**
 * Builds a schema.org Product JSON-LD object from a CommerceProduct.
 * Pass the result into `<SeoHead meta={{ ..., jsonLd: buildProductSchema(product) }} />`.
 */
export function buildProductSchema(product: CommerceProduct): JsonLdObject {
  const defaultVariant = product.variants[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    ...(product.ogImage ? { image: [product.ogImage] } : {}),
    ...(defaultVariant
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: defaultVariant.currency,
            price: (defaultVariant.priceCents / 100).toFixed(2),
            availability: defaultVariant.inStock
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            ...(product.canonicalUrl ? { url: product.canonicalUrl } : {})
          }
        }
      : {})
  };
}
