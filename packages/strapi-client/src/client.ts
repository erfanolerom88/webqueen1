import qs from 'qs';
import type { StrapiArticle, StrapiListResponse, StrapiPage } from './types.js';

export interface StrapiClientConfig {
  baseUrl: string;
  token?: string;
  fetchFn?: typeof fetch;
}

export function createStrapiClient(config: StrapiClientConfig) {
  const baseUrl = config.baseUrl.replace(/\/$/, '');
  const fetchImpl = config.fetchFn ?? fetch;

  async function request<T>(path: string, query?: Record<string, unknown>): Promise<T> {
    const queryString = query ? qs.stringify(query, { encodeValuesOnly: true }) : '';
    const url = `${baseUrl}/api${path}${queryString ? `?${queryString}` : ''}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (config.token) {
      headers['Authorization'] = `Bearer ${config.token}`;
    }

    const res = await fetchImpl(url, { headers });
    if (!res.ok) {
      throw new Error(`Strapi request failed (${res.status}): ${url}`);
    }
    return (await res.json()) as T;
  }

  return {
    async getPages(): Promise<StrapiPage[]> {
      const res = await request<StrapiListResponse<StrapiPage>>('/pages', {
        populate: '*'
      });
      return res.data;
    },

    async getPageBySlug(slug: string): Promise<StrapiPage | null> {
      const res = await request<StrapiListResponse<StrapiPage>>('/pages', {
        filters: { slug: { $eq: slug } },
        populate: '*'
      });
      return res.data[0] ?? null;
    },

    async getArticles(): Promise<StrapiArticle[]> {
      const res = await request<StrapiListResponse<StrapiArticle>>('/articles', {
        populate: '*',
        sort: ['publishedAt:desc']
      });
      return res.data;
    }
  };
}

/**
 * Sample Strapi page payload for local development & sandbox testing
 * when no live Strapi instance is connected yet.
 */
export function getSampleStrapiPage(): StrapiPage {
  return {
    id: 1,
    slug: 'cms-demo',
    title: 'Strapi Dynamic Zone Demo',
    metaTitle: 'Strapi Dynamic Zone Demo — UI Library',
    metaDescription:
      'Example SvelteKit page rendering Strapi dynamic zone blocks through @ui/strapi-client and @ui/seo.',
    canonicalUrl: 'https://example.com/cms-demo',
    publishedAt: '2026-11-27T12:00:00.000Z',
    updatedAt: '2026-11-27T12:00:00.000Z',
    blocks: [
      {
        __component: 'blocks.hero-particles',
        id: 101,
        heading: 'Strapi Dynamic Zone → SvelteKit Components',
        subheading:
          'Each block below is resolved automatically from its Strapi __component name into @ui/core, @ui/fx, and @ui/three.',
        preset: 'network',
        ctaLabel: 'Explore Blocks'
      },
      {
        __component: 'blocks.feature-card',
        id: 102,
        title: 'Typed API Client + SEO Fields',
        description:
          'Pages carry metaTitle, metaDescription, ogImage, and canonicalUrl so @ui/seo renders real metadata and JSON-LD.',
        badge: 'Strapi v5 Ready'
      },
      {
        __component: 'blocks.shader-banner',
        id: 103,
        title: 'GLSL Shader Block',
        subtitle: 'Mapped from blocks.shader-banner directly to <GradientNoiseBg />.'
      },
      {
        __component: 'blocks.voxel-showcase',
        id: 104,
        title: 'Lazy-Loaded 3D Voxel Block',
        mode: 'voxel-grid'
      }
    ]
  };
}
