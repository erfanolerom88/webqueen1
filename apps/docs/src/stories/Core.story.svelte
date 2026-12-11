<script lang="ts">
  import { Badge, Button, Card, Input, QuickActionCard } from '@ui/core';

  export let Hst: any;
  let value = '';
</script>

<Hst.Story title="Core / Components">
  <Hst.Variant title="Buttons & Badges">
    <div style="display: flex; gap: var(--ui-space-2); flex-wrap: wrap; padding: var(--ui-space-4);">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Badge variant="success">Ready</Badge>
    </div>
  </Hst.Variant>

  <Hst.Variant title="Input & Card">
    <div style="max-width: 420px; padding: var(--ui-space-4);">
      <Card variant="elevated">
        <Input label="Email" placeholder="dev@team.internal" bind:value />
      </Card>
    </div>
  </Hst.Variant>

  <Hst.Variant title="Combo: QuickActionCard">
    <div style="max-width: 420px; padding: var(--ui-space-4);">
      <QuickActionCard
        title="Composed Component"
        description="Demonstrates the copy-paste merge pattern directly inside packages/core."
      />
    </div>
  </Hst.Variant>
</Hst.Story>
