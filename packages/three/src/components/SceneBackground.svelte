<script lang="ts">
  import { onMount } from 'svelte';
  import type { Component, Snippet } from 'svelte';
  import { prefersReducedMotion } from '@ui/motion';
  import { LIGHT_3D_BUDGET } from '../budget.js';

  interface Props {
    class?: string;
    children?: Snippet;
  }

  let { class: className = '', children }: Props = $props();

  let hostEl: HTMLDivElement | undefined = $state();
  let CanvasComp: Component<Record<string, unknown>> | null = $state(null);
  let SceneComp: Component<Record<string, unknown>> | null = $state(null);
  let primaryColor = $state('#3b82f6');
  let accentColor = $state('#7c3aed');
  let reducedMotion = $state(false);

  onMount(async () => {
    reducedMotion = prefersReducedMotion();
    if (reducedMotion) return;

    if (hostEl) {
      const styles = getComputedStyle(hostEl);
      primaryColor = styles.getPropertyValue('--ui-color-primary').trim() || '#3b82f6';
      accentColor = styles.getPropertyValue('--ui-color-accent').trim() || '#7c3aed';
    }

    const [threlte, sceneMod] = await Promise.all([
      import('@threlte/core'),
      import('../scenes/BackgroundScene.svelte')
    ]);
    CanvasComp = threlte.Canvas as unknown as Component<Record<string, unknown>>;
    SceneComp = sceneMod.default as unknown as Component<Record<string, unknown>>;
  });
</script>

<div bind:this={hostEl} class="ui-scene-bg {className}">
  {#if !reducedMotion && CanvasComp && SceneComp}
    {@const Canvas = CanvasComp}
    {@const Scene = SceneComp}
    <div class="ui-scene-bg__canvas" aria-hidden="true">
      <Canvas dpr={LIGHT_3D_BUDGET.maxDpr}>
        <Scene {primaryColor} {accentColor} {reducedMotion} />
      </Canvas>
    </div>
  {:else}
    <div class="ui-scene-bg__fallback" aria-hidden="true"></div>
  {/if}

  {#if children}
    <div class="ui-scene-bg__content">
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .ui-scene-bg {
    position: relative;
    overflow: hidden;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    background-color: var(--ui-color-bg-subtle);
    min-height: 200px;
  }

  .ui-scene-bg__canvas,
  .ui-scene-bg__fallback {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .ui-scene-bg__fallback {
    background: radial-gradient(
      circle at 75% 30%,
      color-mix(in srgb, var(--ui-color-accent) 16%, transparent),
      transparent 65%
    );
  }

  .ui-scene-bg__content {
    position: relative;
    z-index: var(--ui-z-base);
    padding: var(--ui-space-6);
  }
</style>
