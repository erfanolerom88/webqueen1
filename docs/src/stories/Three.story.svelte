<script lang="ts">
  import { LowPolyViewer, SceneBackground, VoxelGrid } from '@ui/three';

  export let Hst: any;
</script>

<Hst.Story title="3D / Threlte">
  <Hst.Variant title="VoxelGrid">
    <VoxelGrid gridSize={5} />
  </Hst.Variant>

  <Hst.Variant title="LowPolyViewer">
    <LowPolyViewer shape="icosahedron" />
  </Hst.Variant>

  <Hst.Variant title="SceneBackground">
    <SceneBackground>
      <strong>Lightweight 3D Background (&lt;200 triangles)</strong>
    </SceneBackground>
  </Hst.Variant>
</Hst.Story>
