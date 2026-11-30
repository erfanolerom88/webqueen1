<script lang="ts">
  /**
   * Performance budget:
   * - Grid 5x5 = 25 box geometries (300 triangles total, well under 5,000 limit)
   * - Flat-shaded MeshStandardMaterial, 2 lights, no shadows/postprocessing
   */
  import { T, useTask } from '@threlte/core';

  interface Props {
    gridSize?: number;
    primaryColor?: string;
    accentColor?: string;
    reducedMotion?: boolean;
  }

  let {
    gridSize = 5,
    primaryColor = '#3b82f6',
    accentColor = '#7c3aed',
    reducedMotion = false
  }: Props = $props();

  let elapsed = $state(0);

  const cells = $derived.by(() => {
    const list: Array<{ x: number; z: number; isAccent: boolean; phase: number }> = [];
    const half = (gridSize - 1) / 2;
    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        list.push({
          x: (x - half) * 1.15,
          z: (z - half) * 1.15,
          isAccent: (x + z) % 2 === 0,
          phase: (x + z) * 0.55
        });
      }
    }
    return list;
  });

  useTask((delta) => {
    if (!reducedMotion) {
      elapsed += delta * 1.8;
    }
  });
</script>

<T.PerspectiveCamera makeDefault position={[5.5, 5.2, 5.5]} fov={40} oncreate={(ref) => ref.lookAt(0, 0, 0)} />

<T.AmbientLight intensity={0.7} />
<T.DirectionalLight position={[6, 10, 6]} intensity={1.4} />

<T.Group rotation.y={reducedMotion ? 0.35 : elapsed * 0.12}>
  {#each cells as cell (cell.x + ':' + cell.z)}
    {@const h = reducedMotion ? 0.65 : 0.45 + (Math.sin(elapsed + cell.phase) * 0.5 + 0.5) * 0.9}
    <T.Mesh position={[cell.x, h / 2 - 0.5, cell.z]}>
      <T.BoxGeometry args={[0.9, h, 0.9]} />
      <T.MeshStandardMaterial
        color={cell.isAccent ? primaryColor : accentColor}
        roughness={0.35}
        metalness={0.1}
        flatShading
      />
    </T.Mesh>
  {/each}
</T.Group>
