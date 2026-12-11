<script lang="ts">
  import { onMount } from 'svelte';
  import type { Component } from 'svelte';
  import { prefersReducedMotion } from '@ui/motion';
  import { LIGHT_3D_BUDGET, type LowPolyShape } from '../budget.js';

  interface Props {
    shape?: LowPolyShape;
    wireframe?: boolean;
    class?: string;
  }

  let { shape = 'icosahedron', wireframe = false, class: className = '' }: Props = $props();

  let hostEl: HTMLDivElement | undefined = $state();
  let CanvasComp: Component<Record<string, unknown>> | null = $state(null);
  let SceneComp: Component<Record<string, unknown>> | null = $state(null);
  let color = $state('#3b82f6');
  let reducedMotion = $state(false);

  onMount(async () => {
    reducedMotion = prefersReducedMotion();
    if (hostEl) {
      color = getComputedStyle(hostEl).getPropertyValue('--ui-color-primary').trim() || '#3b82f6';
    }

    const [threlte, sceneMod] = await Promise.all([
      import('@threlte/core'),
      import('../scenes/LowPolyViewerScene.svelte')
    ]);
    CanvasComp = threlte.Canvas as unknown as Component<Record<string, unknown>>;
    SceneComp = sceneMod.default as unknown as Component<Record<string, unknown>>;
  });
</script>

<div bind:this={hostEl} class="ui-three-viewer {className}">
  {#if CanvasComp && SceneComp}
    {@const Canvas = CanvasComp}
    {@const Scene = SceneComp}
    <Canvas dpr={LIGHT_3D_BUDGET.maxDpr}>
      <Scene {shape} {color} {wireframe} {reducedMotion} />
    </Canvas>
  {:else}
    <div class="ui-three-viewer__placeholder">Loading Low-Poly Viewer…</div>
  {/if}
</div>

<style>
  .ui-three-viewer {
    position: relative;
    width: 100%;
    height: 260px;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    background-color: var(--ui-color-bg-subtle);
    overflow: hidden;
    cursor: grab;
  }

  .ui-three-viewer:active {
    cursor: grabbing;
  }

  .ui-three-viewer__placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }
</style>
