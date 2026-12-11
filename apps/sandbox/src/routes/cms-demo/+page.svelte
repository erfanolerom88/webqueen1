<script lang="ts">
  import { Button } from '@ui/core';
  import { DynamicZoneRenderer } from '@ui/strapi-client';
  import { buildWebSiteSchema, SeoHead } from '@ui/seo';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const seoMeta = $derived({
    title: data.page.metaTitle,
    description: data.page.metaDescription,
    ogImage: data.page.ogImage,
    canonical: data.page.canonicalUrl,
    noIndex: data.page.noIndex,
    jsonLd: buildWebSiteSchema({
      name: 'UI Library Sandbox',
      url: 'https://example.com'
    })
  });
</script>

<SeoHead meta={seoMeta} />

<main class="cms-container">
  <div class="cms-nav">
    <a href="/">
      <Button variant="outline" size="sm">← Back to Sandbox</Button>
    </a>
  </div>

  <DynamicZoneRenderer blocks={data.page.blocks} />
</main>

<style>
  .cms-container {
    max-width: 960px;
    margin: 0 auto;
    padding: var(--ui-space-8) var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-6);
  }

  .cms-nav a {
    text-decoration: none;
  }
</style>
