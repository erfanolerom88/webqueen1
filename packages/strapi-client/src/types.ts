import type { ParticlePreset } from '@ui/fx';
import type { LowPolyShape } from '@ui/three';

export interface StrapiSeoFields {
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export interface HeroParticlesBlock {
  __component: 'blocks.hero-particles';
  id: number;
  heading: string;
  subheading?: string;
  preset?: ParticlePreset;
  ctaLabel?: string;
}

export interface FeatureCardBlock {
  __component: 'blocks.feature-card';
  id: number;
  title: string;
  description: string;
  badge?: string;
}

export interface VoxelShowcaseBlock {
  __component: 'blocks.voxel-showcase';
  id: number;
  title: string;
  mode: 'voxel-grid' | 'low-poly';
  shape?: LowPolyShape;
}

export interface ShaderBannerBlock {
  __component: 'blocks.shader-banner';
  id: number;
  title: string;
  subtitle?: string;
}

export type DynamicZoneBlock =
  | HeroParticlesBlock
  | FeatureCardBlock
  | VoxelShowcaseBlock
  | ShaderBannerBlock
  | { __component: string; id: number; [key: string]: unknown };

export interface StrapiPage extends StrapiSeoFields {
  id: number;
  slug: string;
  title: string;
  publishedAt: string;
  updatedAt: string;
  blocks: DynamicZoneBlock[];
}

export interface StrapiArticle extends StrapiSeoFields {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  authorName: string;
  publishedAt: string;
  updatedAt: string;
}

export interface StrapiListResponse<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
