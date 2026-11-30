import type { CommerceProduct } from './types.js';

export interface MedusaClientConfig {
  baseUrl: string;
  publishableKey?: string;
  fetchFn?: typeof fetch;
}

/**
 * Lightweight typed client for Medusa.js v2 Store API.
 */
export function createMedusaClient(config: MedusaClientConfig) {
  const baseUrl = config.baseUrl.replace(/\/$/, '');
  const fetchImpl = config.fetchFn ?? fetch;

  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(config.publishableKey ? { 'x-publishable-api-key': config.publishableKey } : {})
    };

    const res = await fetchImpl(`${baseUrl}${path}`, {
      ...init,
      headers: { ...headers, ...(init?.headers as Record<string, string> | undefined) }
    });

    if (!res.ok) {
      throw new Error(`Medusa request failed (${res.status}): ${path}`);
    }
    return (await res.json()) as T;
  }

  return {
    async listProducts(): Promise<{ products: CommerceProduct[] }> {
      return request<{ products: CommerceProduct[] }>('/store/products');
    },
    async getProductByHandle(handle: string): Promise<CommerceProduct | null> {
      const res = await request<{ products: CommerceProduct[] }>(
        `/store/products?handle=${encodeURIComponent(handle)}`
      );
      return res.products[0] ?? null;
    }
  };
}

/**
 * Sample Medusa catalog for local development & sandbox testing.
 */
export function getSampleProducts(): CommerceProduct[] {
  return [
    {
      id: 'prod_voxel_desk',
      handle: 'voxel-desk-lamp',
      title: 'Voxel Desk Lamp',
      description: 'Low-poly diffused LED desk lamp with matte anodized aluminum base.',
      badge: 'Bestseller',
      category: 'Lighting',
      variants: [
        { id: 'var_lamp_obsidian', title: 'Obsidian', priceCents: 8900, currency: 'USD', inStock: true },
        { id: 'var_lamp_chalk', title: 'Chalk White', priceCents: 8900, currency: 'USD', inStock: true }
      ],
      metaTitle: 'Voxel Desk Lamp — Minimalist Studio Lighting',
      metaDescription: 'Low-poly diffused LED desk lamp with matte anodized aluminum base.',
      canonicalUrl: 'https://example.com/shop/voxel-desk-lamp'
    },
    {
      id: 'prod_mech_keycap',
      handle: 'monolith-keycap-set',
      title: 'Monolith PBT Keycap Set',
      description: 'Double-shot PBT keycaps tuned to our design token color palette.',
      badge: 'New',
      category: 'Hardware',
      variants: [
        { id: 'var_kc_base', title: 'Base Kit', priceCents: 6400, currency: 'USD', inStock: true },
        { id: 'var_kc_pro', title: 'Base + Numpad', priceCents: 7900, currency: 'USD', inStock: true }
      ],
      metaTitle: 'Monolith PBT Keycap Set — Custom Mechanical Keycaps',
      metaDescription: 'Double-shot PBT keycaps tuned to our design token color palette.',
      canonicalUrl: 'https://example.com/shop/monolith-keycap-set'
    },
    {
      id: 'prod_studio_mug',
      handle: 'ceramic-studio-mug',
      title: 'Ceramic Studio Mug',
      description: 'Hand-glazed 350ml stoneware mug built for long shipping sprints.',
      category: 'Lifestyle',
      variants: [
        { id: 'var_mug_slate', title: 'Slate Blue', priceCents: 2800, currency: 'USD', inStock: true }
      ],
      metaTitle: 'Ceramic Studio Mug — Hand-Glazed Stoneware',
      metaDescription: 'Hand-glazed 350ml stoneware mug built for long shipping sprints.',
      canonicalUrl: 'https://example.com/shop/ceramic-studio-mug'
    }
  ];
}
