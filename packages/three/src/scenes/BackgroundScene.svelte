<script lang="ts">
  /**
   * Performance budget:
   * - 5 low-poly wireframe/flat-shaded geometric primitives (< 200 triangles total)
   * - 1 ambient + 1 directional light, zero shadows/postprocessing
   */
  import { T, useTask } from '@threlte/core';

  interface Props {
    primaryColor?: string;
    accentColor?: string;
    reducedMotion?: boolean;
  }

  let {
    primaryColor = '#3b82f6',
    accentColor = '#7c3aed',
    reducedMotion = false
  }: Props = $props();

  let t = $state(0);

  useTask((delta) => {
    if (!reducedMotion) {
      t += delta * 0.5;
    }
  });
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 7]} fov={45} />
<T.AmbientLight intensity={0.7} />
<T.DirectionalLight position={[5, 5, 5]} intensity={1.1} />

<T.Mesh position={[-3.2, Math.sin(t) * 0.4, -1]} rotation.x={t * 0.4} rotation.y={t * 0.6}>
  <T.OctahedronGeometry args={[0.9, 0]} />
  <T.MeshStandardMaterial color={primaryColor} wireframe />
</T.Mesh>

<T.Mesh position={[3.0, Math.cos(t * 0.8) * 0.45, -1.5]} rotation.y={-t * 0.5} rotation.z={t * 0.3}>
  <T.IcosahedronGeometry args={[1.05, 0]} />
  <T.MeshStandardMaterial color={accentColor} wireframe />
</T.Mesh>

<T.Mesh position={[0.4, Math.sin(t * 1.1 + 1.5) * 0.3, -2.5]} rotation.x={t * 0.3} rotation.y={t * 0.3}>
  <T.BoxGeometry args={[1.1, 1.1, 1.1]} />
  <T.MeshStandardMaterial color={primaryColor} flatShading opacity={0.35} transparent />
</T.Mesh>
