<script lang="ts">
  import { gsapAnimate } from '@ui/motion';
  import { Badge, Card } from '@ui/core';

  export let Hst: any;
</script>

<Hst.Story title="Motion / GSAP Presets">
  <Hst.Variant title="Slide Up">
    <div style="padding: var(--ui-space-4);">
      <Card variant="elevated" animation="slide-up">
        <p>Animated with <code>animation="slide-up"</code> via <code>use:gsapAnimate</code>.</p>
      </Card>
    </div>
  </Hst.Variant>

  <Hst.Variant title="Stagger Children">
    <div style="display: flex; gap: var(--ui-space-2); padding: var(--ui-space-4);" use:gsapAnimate={'stagger-children'}>
      <Badge variant="primary">One</Badge>
      <Badge variant="accent">Two</Badge>
      <Badge variant="success">Three</Badge>
    </div>
  </Hst.Variant>
</Hst.Story>
