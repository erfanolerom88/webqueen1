<script lang="ts">
  /**
   * Performance budget:
   * - Single low-poly procedural mesh (< 400 triangles) with flatShading
   * - OrbitControls with damping, 2 lights, zero postprocessing
   */
  import { T, useTask } from '@threlte/core';
  import { OrbitControls } from '@threlte/extras';
  import type { LowPolyShape } from '../budget.js';

  interface Props {
    shape?: LowPolyShape;
    color?: string;
    wireframe?: boolean;
    reducedMotion?: boolean;
  }

  let {
    shape = 'icosahedron',
    color = '#3b82f6',
    wireframe = false,
    reducedMotion = false
  }: Props = $props();

  let rotY = $state(0);

  useTask((delta) => {
    if (!reducedMotion) {
      rotY += delta * 0.6;
    }
  });
</script>

<T.PerspectiveCamera makeDefault position={[0, 1.4, 4.2]} fov={42}>
  <OrbitControls enableDamping enablePan={false} minDistance={2.2} maxDistance={7} />
</T.PerspectiveCamera>

<T.AmbientLight intensity={0.65} />
<T.DirectionalLight position={[4, 6, 5]} intensity={1.5} />

<T.Mesh rotation.y={rotY} rotation.x={0.25}>
  {#if shape === 'icosahedron'}
    <T.IcosahedronGeometry args={[1.3, 0]} />
  {:else if shape === 'octahedron'}
    <T.OctahedronGeometry args={[1.4, 0]} />
  {:else}
    <T.TorusKnotGeometry args={[0.9, 0.28, 48, 8]} />
  {/if}
  <T.MeshStandardMaterial {color} roughness={0.3} metalness={0.15} flatShading {wireframe} />
</T.Mesh>
