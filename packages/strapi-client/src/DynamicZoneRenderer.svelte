<script lang="ts">
  import { Badge, Button, Card } from '@ui/core';
  import { GradientNoiseBg, ParticleField } from '@ui/fx';
  import { LowPolyViewer, VoxelGrid } from '@ui/three';
  import type {
    DynamicZoneBlock,
    FeatureCardBlock,
    HeroParticlesBlock,
    ShaderBannerBlock,
    VoxelShowcaseBlock
  } from './types.js';

  interface Props {
    blocks: DynamicZoneBlock[];
    class?: string;
  }

  let { blocks, class: className = '' }: Props = $props();
</script>

<div class="ui-dz {className}">
  {#each blocks as block (block.__component + '-' + block.id)}
    {#if block.__component === 'blocks.hero-particles'}
      {@const b = block as HeroParticlesBlock}
      <ParticleField preset={b.preset ?? 'stars'}>
        <div class="ui-dz__stack">
          <Badge variant="primary">blocks.hero-particles</Badge>
          <h2>{b.heading}</h2>
          {#if b.subheading}
            <p class="ui-dz__muted">{b.subheading}</p>
          {/if}
          {#if b.ctaLabel}
            <div>
              <Button variant="primary" size="sm">{b.ctaLabel}</Button>
            </div>
          {/if}
        </div>
      </ParticleField>
    {:else if block.__component === 'blocks.feature-card'}
      {@const b = block as FeatureCardBlock}
      <Card variant="elevated" animation="slide-up">
        {#snippet header()}
          <div class="ui-dz__row">
            <strong>{b.title}</strong>
            {#if b.badge}
              <Badge variant="success">{b.badge}</Badge>
            {/if}
          </div>
        {/snippet}
        <p class="ui-dz__muted">{b.description}</p>
      </Card>
    {:else if block.__component === 'blocks.shader-banner'}
      {@const b = block as ShaderBannerBlock}
      <GradientNoiseBg>
        <div class="ui-dz__stack">
          <Badge variant="accent">blocks.shader-banner</Badge>
          <h3>{b.title}</h3>
          {#if b.subtitle}
            <p class="ui-dz__muted">{b.subtitle}</p>
          {/if}
        </div>
      </GradientNoiseBg>
    {:else if block.__component === 'blocks.voxel-showcase'}
      {@const b = block as VoxelShowcaseBlock}
      <Card variant="elevated">
        {#snippet header()}
          <div class="ui-dz__row">
            <strong>{b.title}</strong>
            <Badge variant="outline">blocks.voxel-showcase</Badge>
          </div>
        {/snippet}
        {#if b.mode === 'low-poly'}
          <LowPolyViewer shape={b.shape ?? 'icosahedron'} />
        {:else}
          <VoxelGrid gridSize={5} />
        {/if}
      </Card>
    {:else}
      <Card variant="outline">
        <p class="ui-dz__muted">
          Unknown Strapi block: <code>{block.__component}</code>
        </p>
      </Card>
    {/if}
  {/each}
</div>

<style>
  .ui-dz {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-5);
  }

  .ui-dz__stack {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .ui-dz__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ui-space-3);
  }

  .ui-dz__muted {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
    line-height: var(--ui-leading-relaxed);
  }
</style>
