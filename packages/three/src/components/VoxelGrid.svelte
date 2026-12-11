<script lang="ts">
  import { onMount } from 'svelte';
  import type { Component } from 'svelte';
  import { prefersReducedMotion } from '@ui/motion';
  import { LIGHT_3D_BUDGET } from '../budget.js';

  interface Props {
    gridSize?: number;
    class?: string;
  }

  let { gridSize = 5, class: className = '' }: Props = $props();

  let hostEl: HTMLDivElement | undefined = $state();
  let CanvasComp: Component<Record<string, unknown>> | null = $state(null);
  let SceneComp: Component<Record<string, unknown>> | null = $state(null);
  let primaryColor = $state('#3b82f6');
  let accentColor = $state('#7c3aed');
  let reducedMotion = $state(false);

  onMount(async () => {
    reducedMotion = prefersReducedMotion();
    if (hostEl) {
      const styles = getComputedStyle(hostEl);
      primaryColor = styles.getPropertyValue('--ui-color-primary').trim() || '#3b82f6';
      accentColor = styles.getPropertyValue('--ui-color-accent').trim() || '#7c3aed';
    }

    // Lazy-load Three.js / Threlte only on client so SSR & root bundle stay lean
    const [threlte, sceneMod] = await Promise.all([
      import('@threlte/core'),
      import('../scenes/VoxelGridScene.svelte')
    ]);
    CanvasComp = threlte.Canvas as unknown as Component<Record<string, unknown>>;
    SceneComp = sceneMod.default as unknown as Component<Record<string, unknown>>;
  });
</script>

<div bind:this={hostEl} class="ui-three-box {className}">
  {#if CanvasComp && SceneComp}
    {@const Canvas = CanvasComp}
    {@const Scene = SceneComp}
    <Canvas dpr={LIGHT_3D_BUDGET.maxDpr}>
      <Scene {gridSize} {primaryColor} {accentColor} {reducedMotion} />
    </Canvas>
  {:else}
    <div class="ui-three-box__placeholder">Loading 3D Voxel Grid…</div>
  {/if}
</div>

<style>
  .ui-three-box {
    position: relative;
    width: 100%;
    height: 260px;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    background-color: var(--ui-color-bg-subtle);
    overflow: hidden;
  }

  .ui-three-box__placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }
</style>
