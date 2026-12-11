<script lang="ts">
  import {
    Badge,
    Button,
    Card,
    QuickActionCard,
    WeatherDashboard,
    type AnimationPreset,
    type WeatherCondition
  } from '@ui/core';
  import { GradientNoiseBg, ParticleField, type ParticlePreset } from '@ui/fx';
  import { LowPolyViewer, VoxelGrid, type LowPolyShape } from '@ui/three';
  import { getSampleProducts, ProductCard } from '@ui/commerce-ui';
  import type { StudioBlock } from './studio-types.js';

  interface Props {
    block: StudioBlock;
  }

  let { block }: Props = $props();
  const sampleProducts = getSampleProducts();
</script>

{#if block.type === 'fx.hero-particles'}
  <ParticleField preset={(block.props.preset as ParticlePreset) ?? 'network'}>
    <div class="blk-stack">
      <h2>{String(block.props.heading ?? '')}</h2>
      <p class="blk-muted">{String(block.props.subheading ?? '')}</p>
      {#if block.props.ctaLabel}
        <div>
          <Button variant="primary" size="sm">{String(block.props.ctaLabel)}</Button>
        </div>
      {/if}
    </div>
  </ParticleField>
{:else if block.type === 'core.feature-card'}
  <Card
    variant={(block.props.variant as 'elevated' | 'subtle' | 'outline') ?? 'elevated'}
    animation={(block.props.animation as AnimationPreset) ?? 'none'}
  >
    {#snippet header()}
      <div class="blk-row">
        <strong>{String(block.props.title ?? '')}</strong>
        {#if block.props.badge}
          <Badge variant="primary">{String(block.props.badge)}</Badge>
        {/if}
      </div>
    {/snippet}
    <p class="blk-muted">{String(block.props.body ?? '')}</p>
  </Card>
{:else if block.type === 'core.quick-action'}
  <QuickActionCard
    title={String(block.props.title ?? '')}
    description={String(block.props.description ?? '')}
    actionLabel={String(block.props.actionLabel ?? 'Action')}
    statusLabel={String(block.props.statusLabel ?? 'Ready')}
  />
{:else if block.type === 'core.weather-dashboard'}
  <WeatherDashboard
    city={String(block.props.city ?? 'Istanbul')}
    tempC={Number(block.props.tempC ?? 17)}
    condition={(block.props.condition as WeatherCondition) ?? 'Partly Cloudy'}
  />
{:else if block.type === 'fx.shader-banner'}
  <GradientNoiseBg>
    <div class="blk-stack">
      <h3>{String(block.props.title ?? '')}</h3>
      <p class="blk-muted">{String(block.props.subtitle ?? '')}</p>
    </div>
  </GradientNoiseBg>
{:else if block.type === 'three.voxel-grid'}
  <Card variant="elevated">
    {#snippet header()}
      <strong>{String(block.props.caption ?? '3D Voxel Grid')}</strong>
    {/snippet}
    <VoxelGrid gridSize={Math.max(3, Math.min(6, Number(block.props.gridSize ?? 5)))} />
  </Card>
{:else if block.type === 'three.low-poly'}
  <Card variant="elevated">
    {#snippet header()}
      <strong>{String(block.props.caption ?? 'Low-Poly Viewer')}</strong>
    {/snippet}
    <LowPolyViewer
      shape={(block.props.shape as LowPolyShape) ?? 'icosahedron'}
      wireframe={Boolean(block.props.wireframe)}
    />
  </Card>
{:else if block.type === 'commerce.product-grid'}
  {@const cat = String(block.props.category ?? 'All')}
  {@const filtered =
    cat === 'All' ? sampleProducts : sampleProducts.filter((p) => p.category === cat)}
  <div class="blk-stack">
    <h3>{String(block.props.heading ?? 'Products')}</h3>
    <div class="blk-product-grid">
      {#each filtered as product (product.id)}
        <ProductCard {product} />
      {/each}
    </div>
  </div>
{:else if block.type === 'commerce.featured-product'}
  {@const handle = String(block.props.productHandle ?? 'voxel-desk-lamp')}
  {@const featured = sampleProducts.find((p) => p.handle === handle) ?? sampleProducts[0]!}
  <div class="blk-stack">
    {#if block.props.promoLabel}
      <div>
        <Badge variant="accent">{String(block.props.promoLabel)}</Badge>
      </div>
    {/if}
    <ProductCard product={featured} />
  </div>
{:else}
  <Card variant="outline">
    <p class="blk-muted">Unknown block type: <code>{block.type}</code></p>
  </Card>
{/if}

<style>
  .blk-stack {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .blk-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ui-space-2);
  }

  .blk-muted {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
  }

  .blk-product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--ui-space-4);
  }
</style>
