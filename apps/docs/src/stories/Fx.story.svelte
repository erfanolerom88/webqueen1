<script lang="ts">
  import { GradientNoiseBg, HoverDistortion, ParticleField } from '@ui/fx';

  export let Hst: any;
</script>

<Hst.Story title="FX / Particles & Shaders">
  <Hst.Variant title="ParticleField (network)">
    <ParticleField preset="network">
      <strong>Network Preset (45 FPS cap)</strong>
    </ParticleField>
  </Hst.Variant>

  <Hst.Variant title="GradientNoiseBg">
    <GradientNoiseBg>
      <strong>GLSL Value Noise Background</strong>
    </GradientNoiseBg>
  </Hst.Variant>

  <Hst.Variant title="HoverDistortion">
    <HoverDistortion>
      <strong>Interactive Hover Ripple Shader</strong>
    </HoverDistortion>
  </Hst.Variant>
</Hst.Story>
