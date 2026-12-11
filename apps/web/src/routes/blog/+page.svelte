<script lang="ts">
  import { DynamicZoneRenderer, getSampleStrapiPage } from '@ui/strapi-client';
  import { buildBreadcrumbSchema, SeoHead } from '@ui/seo';

  const page = getSampleStrapiPage();
</script>

<SeoHead
  meta={{
    title: page.metaTitle,
    description: page.metaDescription,
    canonical: 'https://example.com/blog',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', url: 'https://example.com/' },
      { name: 'CMS / Blog', url: 'https://example.com/blog' }
    ])
  }}
/>

<div class="blog-container">
  <DynamicZoneRenderer blocks={page.blocks} />
</div>

<style>
  .blog-container {
    max-width: 960px;
    margin: 0 auto;
    padding: var(--ui-space-8) var(--ui-space-6);
  }
</style>
