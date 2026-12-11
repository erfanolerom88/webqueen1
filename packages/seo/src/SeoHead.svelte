<script lang="ts">
  import type { JsonLdObject } from './schema.js';

  export interface SeoMeta {
    title: string;
    description?: string;
    ogImage?: string;
    canonical?: string;
    noIndex?: boolean;
    ogType?: 'website' | 'article' | 'product';
    twitterCard?: 'summary' | 'summary_large_image';
    jsonLd?: JsonLdObject | JsonLdObject[];
  }

  interface Props {
    meta: SeoMeta;
  }

  let { meta }: Props = $props();

  const jsonLdScripts = $derived.by(() => {
    if (!meta.jsonLd) return [];
    const list = Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd];
    return list.map((obj) => JSON.stringify(obj));
  });
</script>

<svelte:head>
  <title>{meta.title}</title>

  {#if meta.description}
    <meta name="description" content={meta.description} />
    <meta property="og:description" content={meta.description} />
    <meta name="twitter:description" content={meta.description} />
  {/if}

  <meta property="og:title" content={meta.title} />
  <meta property="og:type" content={meta.ogType ?? 'website'} />
  <meta name="twitter:title" content={meta.title} />
  <meta name="twitter:card" content={meta.twitterCard ?? 'summary_large_image'} />

  {#if meta.ogImage}
    <meta property="og:image" content={meta.ogImage} />
    <meta name="twitter:image" content={meta.ogImage} />
  {/if}

  {#if meta.canonical}
    <link rel="canonical" href={meta.canonical} />
    <meta property="og:url" content={meta.canonical} />
  {/if}

  {#if meta.noIndex}
    <meta name="robots" content="noindex, nofollow" />
  {/if}

  {#each jsonLdScripts as scriptContent}
    {@html `<script type="application/ld+json">${scriptContent}</script>`}
  {/each}
</svelte:head>
