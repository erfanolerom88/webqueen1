<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';
  import { prefersReducedMotion } from '@ui/motion';
  import { createProgram, hexToRgbNormalized } from './webgl-utils.js';

  interface Props {
    speed?: number;
    class?: string;
    children?: Snippet;
  }

  let { speed = 0.4, class: className = '', children }: Props = $props();

  let canvasEl: HTMLCanvasElement | undefined = $state();
  let reduced = $state(false);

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
    uniform vec3 u_colorA;
    uniform vec3 u_colorB;
    uniform vec3 u_bg;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      vec2 uv = v_uv;
      float n1 = noise(uv * 2.5 + vec2(u_time * 0.3, u_time * 0.15));
      float n2 = noise(uv * 4.0 - vec2(u_time * 0.2, u_time * 0.25));
      float blend = smoothstep(0.15, 0.85, (n1 + n2) * 0.5);
      vec3 grad = mix(u_colorA, u_colorB, blend);
      vec3 finalColor = mix(u_bg, grad, 0.45);
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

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
    const colorALoc = gl.getUniformLocation(program, 'u_colorA');
    const colorBLoc = gl.getUniformLocation(program, 'u_colorB');
    const bgLoc = gl.getUniformLocation(program, 'u_bg');

    const styles = getComputedStyle(canvasEl);
    const colorA = hexToRgbNormalized(styles.getPropertyValue('--ui-color-primary'), [0.15, 0.39, 0.92]);
    const colorB = hexToRgbNormalized(styles.getPropertyValue('--ui-color-accent'), [0.49, 0.23, 0.93]);
    const bg = hexToRgbNormalized(styles.getPropertyValue('--ui-color-bg-subtle'), [0.06, 0.09, 0.16]);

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

      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const elapsed = ((now - start) / 1000) * speed;
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform3fv(colorALoc, colorA);
      gl.uniform3fv(colorBLoc, colorB);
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

<div class="ui-shader-bg {className}">
  {#if !reduced}
    <canvas bind:this={canvasEl} class="ui-shader-bg__canvas" aria-hidden="true"></canvas>
  {:else}
    <div class="ui-shader-bg__fallback" aria-hidden="true"></div>
  {/if}

  {#if children}
    <div class="ui-shader-bg__content">
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .ui-shader-bg {
    position: relative;
    overflow: hidden;
    border-radius: var(--ui-radius-lg);
    border: 1px solid var(--ui-color-border);
    min-height: 200px;
  }

  .ui-shader-bg__canvas,
  .ui-shader-bg__fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    pointer-events: none;
  }

  .ui-shader-bg__fallback {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--ui-color-primary) 28%, var(--ui-color-bg-subtle)),
      color-mix(in srgb, var(--ui-color-accent) 28%, var(--ui-color-bg-subtle))
    );
  }

  .ui-shader-bg__content {
    position: relative;
    z-index: var(--ui-z-base);
    padding: var(--ui-space-6);
  }
</style>
