export { default as SeoHead } from './SeoHead.svelte';
export type { SeoMeta } from './SeoHead.svelte';

export {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildBreadcrumbSchema,
  buildArticleSchema
} from './schema.js';
export type {
  JsonLdObject,
  OrganizationInput,
  WebSiteInput,
  BreadcrumbItem,
  ArticleInput
} from './schema.js';

export { generateSitemapXml } from './sitemap.js';
export type { SitemapEntry } from './sitemap.js';

export { generateRobotsTxt } from './robots.js';
export type { RobotsRule, RobotsConfig } from './robots.js';
