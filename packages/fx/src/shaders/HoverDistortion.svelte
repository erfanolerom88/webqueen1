<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';
  import { prefersReducedMotion } from '@ui/motion';
  import { createProgram, hexToRgbNormalized } from './webgl-utils.js';

  interface Props {
    intensity?: number;
    class?: string;
    children?: Snippet;
  }

  let { intensity = 0.08, class: className = '', children }: Props = $props();

  let canvasEl: HTMLCanvasElement | undefined = $state();
  let reduced = $state(false);
  let pointerX = 0.5;
  let pointerY = 0.5;
  let hoverStrength = 0;
  let targetStrength = 0;

  const VERTEX_SHADER = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision mediump float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_strength;
    uniform vec3 u_primary;
    uniform vec3 u_accent;
    uniform vec3 u_bg;

    void main() {
      vec2 uv = v_uv;
      float dist = distance(uv, u_mouse);
      float ripple = sin(dist * 24.0 - u_time * 4.5) * exp(-dist * 4.5) * u_strength;
      vec2 warped = uv + vec2(ripple, ripple * 0.7);

      float grid = smoothstep(0.03, 0.0, abs(fract(warped.x * 10.0) - 0.5)) * 0.15 +
                   smoothstep(0.03, 0.0, abs(fract(warped.y * 6.0) - 0.5)) * 0.15;

      vec3 glow = mix(u_primary, u_accent, warped.x) * (0.22 + grid + abs(ripple) * 3.0);
      gl_FragColor = vec4(mix(u_bg, glow, 0.75), 1.0);
    }
  `;

  function handlePointerMove(e: PointerEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    pointerX = (e.clientX - rect.left) / rect.width;
    pointerY = 1.0 - (e.clientY - rect.top) / rect.height;
    targetStrength = intensity;
  }

  function handlePointerLeave() {
    targetStrength = 0;
  }

  onMount(() => {
    reduced = prefersReducedMotion();
    if (reduced || !canvasEl) return;

    const gl = canvasEl.getContext('webgl', { antialias: false, preserveDrawingBuffer: false });
    if (!gl) return;

    const program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
    if (!program) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const strengthLoc = gl.getUniformLocation(program, 'u_strength');
    const primaryLoc = gl.getUniformLocation(program, 'u_primary');
    const accentLoc = gl.getUniformLocation(program, 'u_accent');
    const bgLoc = gl.getUniformLocation(program, 'u_bg');

    const styles = getComputedStyle(canvasEl);
    const primary = hexToRgbNormalized(styles.getPropertyValue('--ui-color-primary'), [0.15, 0.39, 0.92]);
    const accent = hexToRgbNormalized(styles.getPropertyValue('--ui-color-accent'), [0.49, 0.23, 0.93]);
    const bg = hexToRgbNormalized(styles.getPropertyValue('--ui-color-bg-elevated'), [0.08, 0.11, 0.19]);

    let rafId = 0;
    const start = performance.now();

    function render(now: number) {
      if (!gl || !canvasEl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvasEl.clientWidth * dpr);
      const h = Math.floor(canvasEl.clientHeight * dpr);
      if (canvasEl.width !== w || canvasEl.height !== h) {
        canvasEl.width = w;
        canvasEl.height = h;
        gl.viewport(0, 0, w, h);
      }

      hoverStrength += (targetStrength - hoverStrength) * 0.12;

      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.uniform2f(mouseLoc, pointerX, pointerY);
      gl.uniform1f(strengthLoc, hoverStrength);
      gl.uniform3fv(primaryLoc, primary);
      gl.uniform3fv(accentLoc, accent);
      gl.uniform3fv(bgLoc, bg);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  });
</script>

<div
  class="ui-hover-distortion {className}"
  role="region"
  onpointermove={handlePointerMove}
  onpointerleave={handlePointerLeave}
>
  {#if !reduced}
    <canvas bind:this={canvasEl} class="ui-hover-distortion__canvas" aria-hidden="true"></canvas>
  {:else}
    <div class="ui-hover-distortion__fallback" aria-hidden="true"></div>
  {/if}

  {#if children}
    <div class="ui-hover-distortion__content">
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .ui-hover-distortion {
    position: relative;
    overflow: hidden;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    min-height: 200px;
    cursor: crosshair;
  }

  .ui-hover-distortion__canvas,
  .ui-hover-distortion__fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    pointer-events: none;
  }

  .ui-hover-distortion__fallback {
    background-color: var(--ui-color-bg-elevated);
  }

  .ui-hover-distortion__content {
    position: relative;
    z-index: var(--ui-z-base);
    padding: var(--ui-space-6);
  }
</style>
