<script lang="ts">
  import { Badge, Button, Card, WeatherDashboard } from '@ui/core';
  import { GradientNoiseBg, ParticleField, type ParticlePreset } from '@ui/fx';
  import { LowPolyViewer, VoxelGrid, type LowPolyShape } from '@ui/three';
  import { getSampleProducts, ProductCard } from '@ui/commerce-ui';
  import { SeoHead } from '@ui/seo';

  interface StudioBlock {
    id: string;
    type: string;
    props: Record<string, string | boolean | number>;
  }

  interface StudioDoc {
    slug: string;
    layout: { direction: 'column' | 'row'; gap: string; maxWidth: string };
    seo: { metaTitle: string; metaDescription: string; noIndex?: boolean };
    blocks: StudioBlock[];
  }

  const defaultDoc: StudioDoc = {
    slug: 'studio-preview',
    layout: { direction: 'column', gap: '6', maxWidth: 'lg' },
    seo: {
      metaTitle: 'Studio Published Page — Monolith',
      metaDescription: 'Live rendered page from a StudioPageDocument JSON payload.'
    },
    blocks: [
      {
        id: 'b1',
        type: 'fx.hero-particles',
        props: {
          heading: 'Rendered Directly from Studio JSON',
          subheading: 'Paste any JSON exported from Studio below to preview how it renders on the public site.',
          ctaLabel: 'Open Shop',
          preset: 'stars'
        }
      },
      {
        id: 'b2',
        type: 'commerce.product-grid',
        props: {
          heading: 'Studio Commerce Block',
          category: 'All'
        }
      }
    ]
  };

  let doc = $state<StudioDoc>(defaultDoc);
  let jsonInput = $state(JSON.stringify(defaultDoc, null, 2));
  let showEditor = $state(false);
  let errorMsg = $state('');
  const sampleProducts = getSampleProducts();

  function applyJson() {
    try {
      const parsed = JSON.parse(jsonInput) as StudioDoc;
      if (!parsed || !Array.isArray(parsed.blocks)) {
        errorMsg = 'JSON must contain a blocks array.';
        return;
      }
      doc = parsed;
      errorMsg = '';
      showEditor = false;
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : 'Invalid JSON';
    }
  }
</script>

<SeoHead
  meta={{
    title: doc.seo?.metaTitle || 'Studio Preview',
    description: doc.seo?.metaDescription || '',
    noIndex: doc.seo?.noIndex
  }}
/>

<div class="sp-container">
  <div class="sp-bar">
    <div class="sp-bar__left">
      <Badge variant="primary">Studio → Web Renderer</Badge>
      <code>/{doc.slug}</code>
    </div>
    <Button variant="outline" size="sm" onclick={() => (showEditor = !showEditor)}>
      {showEditor ? 'Hide JSON Loader' : 'Load Studio JSON'}
    </Button>
  </div>

  {#if showEditor}
    <Card variant="subtle">
      <div class="sp-editor">
        <textarea class="sp-textarea" rows="10" bind:value={jsonInput}></textarea>
        {#if errorMsg}
          <p class="sp-error">{errorMsg}</p>
        {/if}
        <div>
          <Button variant="primary" size="sm" onclick={applyJson}>Render JSON</Button>
        </div>
      </div>
    </Card>
  {/if}

  <div
    class="sp-canvas"
    style="
      flex-direction: {doc.layout?.direction ?? 'column'};
      flex-wrap: {doc.layout?.direction === 'row' ? 'wrap' : 'nowrap'};
      gap: var(--ui-space-{doc.layout?.gap ?? '6'});
    "
  >
    {#each doc.blocks as block (block.id)}
      {#if block.type === 'fx.hero-particles'}
        <ParticleField preset={(block.props.preset as ParticlePreset) ?? 'network'}>
          <div class="sp-stack">
            <h2>{String(block.props.heading ?? '')}</h2>
            <p class="sp-muted">{String(block.props.subheading ?? '')}</p>
            {#if block.props.ctaLabel}
              <div><Button variant="primary" size="sm">{String(block.props.ctaLabel)}</Button></div>
            {/if}
          </div>
        </ParticleField>
      {:else if block.type === 'core.feature-card'}
        <Card variant="elevated">
          {#snippet header()}
            <strong>{String(block.props.title ?? '')}</strong>
          {/snippet}
          <p class="sp-muted">{String(block.props.body ?? '')}</p>
        </Card>
      {:else if block.type === 'core.weather-dashboard'}
        <WeatherDashboard city={String(block.props.city ?? 'Istanbul')} tempC={Number(block.props.tempC ?? 17)} />
      {:else if block.type === 'fx.shader-banner'}
        <GradientNoiseBg>
          <div class="sp-stack">
            <h3>{String(block.props.title ?? '')}</h3>
            <p class="sp-muted">{String(block.props.subtitle ?? '')}</p>
          </div>
        </GradientNoiseBg>
      {:else if block.type === 'three.voxel-grid'}
        <VoxelGrid gridSize={Number(block.props.gridSize ?? 5)} />
      {:else if block.type === 'three.low-poly'}
        <LowPolyViewer shape={(block.props.shape as LowPolyShape) ?? 'icosahedron'} />
      {:else if block.type === 'commerce.product-grid'}
        <div class="sp-stack">
          <h3>{String(block.props.heading ?? 'Products')}</h3>
          <div class="sp-grid">
            {#each sampleProducts as product (product.id)}
              <ProductCard {product} />
            {/each}
          </div>
        </div>
      {/if}
    {/each}
  </div>
</div>

<style>
  .sp-container {
    max-width: 1120px;
    margin: 0 auto;
    padding: var(--ui-space-8) var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-6);
  }

  .sp-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--ui-space-4);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .sp-bar__left {
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
  }

  .sp-editor {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .sp-textarea {
    width: 100%;
    padding: var(--ui-space-3);
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-xs);
    background: var(--ui-color-bg-elevated);
    color: var(--ui-color-fg);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-md);
  }

  .sp-error {
    color: var(--ui-color-destructive);
    font-size: var(--ui-text-xs);
  }

  .sp-canvas {
    display: flex;
  }

  .sp-stack {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
    width: 100%;
  }

  .sp-muted {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
  }

  .sp-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--ui-space-4);
  }
</style>
