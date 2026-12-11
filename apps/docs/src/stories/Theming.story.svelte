<script lang="ts">
  import { applyTheme, type ThemeMode } from '@ui/tokens';
  import { Badge, Button, Card } from '@ui/core';

  export let Hst: any;

  let mode: ThemeMode = 'light';
  let primaryHex = '#2563eb';

  function updateTheme(nextMode: ThemeMode) {
    mode = nextMode;
    applyTheme(mode);
  }

  function updatePrimary(hex: string) {
    primaryHex = hex;
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--ui-color-primary', hex);
      document.documentElement.style.setProperty('--ui-color-ring', hex);
    }
  }
</script>

<Hst.Story title="Tokens / Live Theming">
  <div style="padding: var(--ui-space-6); display: flex; flex-direction: column; gap: var(--ui-space-4);">
    <div style="display: flex; gap: var(--ui-space-2);">
      <Button variant="primary" size="sm" onclick={() => updateTheme(mode === 'light' ? 'dark' : 'light')}>
        Toggle {mode === 'light' ? 'Dark' : 'Light'}
      </Button>
      {#each ['#2563eb', '#7c3aed', '#059669', '#e11d48'] as hex}
        <Button variant="outline" size="sm" onclick={() => updatePrimary(hex)}>{hex}</Button>
      {/each}
    </div>

    <Card variant="elevated">
      {#snippet header()}
        <strong>Runtime Token Override Preview</strong>
      {/snippet}
      <p style="color: var(--ui-color-fg-muted);">
        Active mode: <Badge variant="primary">{mode}</Badge> · Primary: <code>{primaryHex}</code>
      </p>
    </Card>
  </div>
</Hst.Story>
