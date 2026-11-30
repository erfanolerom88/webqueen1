<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';
  import type { Container } from '@tsparticles/engine';
  import { prefersReducedMotion } from '@ui/motion';
  import { getParticleOptions, type ParticlePreset } from './presets.js';

  interface Props {
    preset?: ParticlePreset;
    /** CSS variable name without var(), defaults to --ui-color-primary */
    colorVar?: string;
    class?: string;
    children?: Snippet;
  }

  let {
    preset = 'stars',
    colorVar = '--ui-color-primary',
    class: className = '',
    children
  }: Props = $props();

  const containerId = `ui-particles-${Math.random().toString(36).slice(2, 9)}`;
  let hostEl: HTMLDivElement | undefined = $state();
  let reduced = $state(false);
  let activeContainer: Container | undefined;

  async function initParticles(currentPreset: ParticlePreset, currentColorVar: string) {
    if (typeof window === 'undefined' || !hostEl) return;

    reduced = prefersReducedMotion();
    if (reduced) {
      activeContainer?.destroy();
      activeContainer = undefined;
      return;
    }

    const { tsParticles } = await import('@tsparticles/engine');
    const { loadSlim } = await import('@tsparticles/slim');
    await loadSlim(tsParticles);

    const resolvedColor =
      getComputedStyle(hostEl).getPropertyValue(currentColorVar).trim() || '#3b82f6';

    activeContainer?.destroy();
    activeContainer = await tsParticles.load({
      id: containerId,
      options: getParticleOptions(currentPreset, resolvedColor)
    });
  }

  onMount(() => {
    void initParticles(preset, colorVar);
    return () => {
      activeContainer?.destroy();
      activeContainer = undefined;
    };
  });

  $effect(() => {
    // Re-initialize when preset or colorVar changes on client
    const p = preset;
    const c = colorVar;
    if (hostEl) {
      void initParticles(p, c);
    }
  });
</script>

<div bind:this={hostEl} class="ui-particle-field {className}" data-preset={preset}>
  {#if !reduced}
    <div id={containerId} class="ui-particle-field__canvas" aria-hidden="true"></div>
  {:else}
    <div class="ui-particle-field__fallback" aria-hidden="true"></div>
  {/if}

  {#if children}
    <div class="ui-particle-field__content">
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .ui-particle-field {
    position: relative;
    overflow: hidden;
    border-radius: var(--ui-radius-lg);
    background-color: var(--ui-color-bg-subtle);
    border: 1px solid var(--ui-color-border);
    min-height: 220px;
  }

  .ui-particle-field__canvas,
  .ui-particle-field__fallback {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .ui-particle-field__fallback {
    background: radial-gradient(
      circle at 30% 40%,
      color-mix(in srgb, var(--ui-color-primary) 16%, transparent),
      transparent 70%
    );
  }

  .ui-particle-field__content {
    position: relative;
    z-index: var(--ui-z-base);
    padding: var(--ui-space-6);
  }
</style>
