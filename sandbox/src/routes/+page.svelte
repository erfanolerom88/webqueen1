<script lang="ts">
  import { applyTheme, tokens, type ThemeMode } from '@ui/tokens';
  import { gsapAnimate, setReducedMotionOverride } from '@ui/motion';
  import { GradientNoiseBg, HoverDistortion, ParticleField, type ParticlePreset } from '@ui/fx';
  import { LowPolyViewer, SceneBackground, VoxelGrid, type LowPolyShape } from '@ui/three';
  import {
    Badge,
    Button,
    Card,
    Dialog,
    Input,
    Menu,
    QuickActionCard,
    Select,
    Tabs,
    Tooltip,
    WeatherDashboard,
    type MenuItem,
    type SelectOption,
    type TabItem
  } from '@ui/core';

  let theme = $state<ThemeMode>('light');
  let customPrimary = $state('#2563eb');
  let activeSection = $state('core');
  let reducedMotion = $state(false);
  let replayKey = $state(0);
  let particlePreset = $state<ParticlePreset>('network');
  let lowPolyShape = $state<LowPolyShape>('icosahedron');

  // Interactive demo state
  let nameInput = $state('');
  let selectedRole = $state('frontend');
  let demoDialogOpen = $state(false);
  let lastAction = $state('None yet');

  const sectionTabs: TabItem[] = [
    { value: 'core', label: 'Core Components (@ui/core)' },
    { value: 'motion', label: 'Motion (@ui/motion)' },
    { value: 'fx', label: 'FX & Shaders (@ui/fx)' },
    { value: 'three', label: '3D / Voxel (@ui/three)' },
    { value: 'tokens', label: 'Design Tokens (@ui/tokens)' }
  ];

  function toggleReducedMotion() {
    reducedMotion = !reducedMotion;
    setReducedMotionOverride(reducedMotion);
    replayKey += 1;
  }

  const roleOptions: SelectOption[] = [
    { value: 'frontend', label: 'Frontend Engineer' },
    { value: 'designer', label: 'Design Systems' },
    { value: 'creative', label: 'Creative Technologist (3D/FX)' },
    { value: 'backend', label: 'Strapi / Commerce Backend' }
  ];

  const menuItems: MenuItem[] = [
    { id: 'copy', label: 'Copy token snippet', onSelect: () => (lastAction = 'Copied snippet') },
    {
      id: 'inspect',
      label: 'Inspect CSS vars',
      onSelect: () => (lastAction = 'Inspected CSS vars')
    },
    {
      id: 'reset',
      label: 'Reset theme',
      destructive: true,
      onSelect: () => {
        applyAccentOverride('#2563eb');
        lastAction = 'Reset theme';
      }
    }
  ];

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
  }

  function applyAccentOverride(hex: string) {
    customPrimary = hex;
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--ui-color-primary', hex);
      document.documentElement.style.setProperty('--ui-color-ring', hex);
    }
  }

  const colorKeys = Object.keys(tokens.colors.light) as Array<keyof typeof tokens.colors.light>;

  function toKebab(str: string): string {
    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  }
</script>

<main class="container">
  <header class="header">
    <div>
      <p class="eyebrow">UI Library Sandbox · Tasks 1–3</p>
      <h1>Tokens & Core Components</h1>
      <p class="subtitle">
        Every component is built on Bits UI primitives and skinned strictly with
        <code>@ui/tokens</code> CSS custom properties.
      </p>
    </div>

    <div class="controls">
      <Button variant="primary" onclick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </Button>

      <div class="accent-picker">
        <span>Runtime primary:</span>
        {#each ['#2563eb', '#7c3aed', '#059669', '#ea580c', '#e11d48'] as swatch}
          <button
            class="swatch-dot"
            class:active={customPrimary === swatch}
            style="background: {swatch};"
            aria-label="Set primary color to {swatch}"
            onclick={() => applyAccentOverride(swatch)}
          ></button>
        {/each}
      </div>
    </div>
  </header>

  <Tabs items={sectionTabs} bind:value={activeSection}>
    {#snippet panel(tab)}
      {#if tab === 'core'}
        <div class="showcase-grid">
          <Card variant="elevated">
            {#snippet header()}
              <div class="card-head">
                <strong>Buttons & Badges</strong>
                <Badge variant="primary">Core</Badge>
              </div>
            {/snippet}

            <div class="stack">
              <div class="row">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div class="row">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="destructive">Error</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
            </div>
          </Card>

          <Card variant="elevated">
            {#snippet header()}
              <div class="card-head">
                <strong>Input & Select</strong>
                <Badge variant="accent">Bits UI</Badge>
              </div>
            {/snippet}

            <div class="stack">
              <Input
                label="Component name"
                placeholder="e.g. WeatherDashboard"
                hint="Lives in packages/core/src/components/"
                bind:value={nameInput}
              />
              <Select label="Team role" options={roleOptions} bind:value={selectedRole} />
            </div>
          </Card>

          <Card variant="elevated">
            {#snippet header()}
              <div class="card-head">
                <strong>Dialog, Tooltip & Menu</strong>
                <Badge variant="outline">Overlays</Badge>
              </div>
            {/snippet}

            <div class="stack">
              <div class="row">
                <Dialog
                  bind:open={demoDialogOpen}
                  title="Token-Skinned Dialog"
                  description="Built on Bits UI Dialog primitive with full keyboard & focus trap support."
                >
                  {#snippet trigger()}
                    <Button variant="secondary">Open Dialog</Button>
                  {/snippet}

                  <p>
                    Try toggling Light/Dark mode or changing the runtime primary color — this modal
                    inherits every token automatically.
                  </p>

                  {#snippet footer()}
                    <Button variant="ghost" size="sm" onclick={() => (demoDialogOpen = false)}>
                      Close
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onclick={() => {
                        lastAction = 'Confirmed dialog';
                        demoDialogOpen = false;
                      }}
                    >
                      Save
                    </Button>
                  {/snippet}
                </Dialog>

                <Tooltip content="Powered by Bits UI Tooltip">
                  <Button variant="outline">Hover me</Button>
                </Tooltip>

                <Menu items={menuItems}>
                  {#snippet trigger()}
                    <Button variant="ghost">Actions ▾</Button>
                  {/snippet}
                </Menu>
              </div>

              <p class="muted">Last action: <code>{lastAction}</code></p>
            </div>
          </Card>

          <QuickActionCard
            title="Combo Pattern: QuickActionCard"
            description="Composes Card, Badge, Button, Tooltip, and Dialog directly in one .svelte file — no CLI or scaffolding required."
            statusLabel="Merged"
            statusVariant="success"
            actionLabel="Test Combo"
            onConfirm={() => (lastAction = 'Confirmed QuickActionCard')}
          />

          <div style="grid-column: 1 / -1;">
            <WeatherDashboard city="Istanbul" tempC={17} condition="Partly Cloudy" />
          </div>
        </div>
      {:else if tab === 'motion'}
        <div class="stack">
          <div class="row">
            <Button variant="primary" size="sm" onclick={() => (replayKey += 1)}>
              Replay Animations
            </Button>
            <Button variant="outline" size="sm" onclick={toggleReducedMotion}>
              Reduced Motion: {reducedMotion ? 'ON (Fallback)' : 'OFF'}
            </Button>
          </div>

          {#key replayKey}
            <div class="showcase-grid">
              <Card variant="elevated" animation="fade">
                {#snippet header()}
                  <div class="card-head">
                    <strong>Preset: fade</strong>
                    <Badge variant="primary" animation="scale">GSAP</Badge>
                  </div>
                {/snippet}
                <p class="muted">
                  Uses <code>animation="fade"</code> directly on <code>&lt;Card&gt;</code>.
                </p>
              </Card>

              <Card variant="elevated" animation="slide-up">
                {#snippet header()}
                  <div class="card-head">
                    <strong>Preset: slide-up</strong>
                    <Badge variant="accent">use:gsapAnimate</Badge>
                  </div>
                {/snippet}
                <p class="muted">
                  Smooth entrance with automatic cleanup and reduced-motion fallback.
                </p>
              </Card>

              <Card variant="elevated" animation="scale">
                {#snippet header()}
                  <div class="card-head">
                    <strong>Preset: scale</strong>
                    <Badge variant="success">Spring-like</Badge>
                  </div>
                {/snippet}
                <p class="muted">Back-out easing for modal/card pop-in effects.</p>
              </Card>

              <Card variant="subtle">
                {#snippet header()}
                  <div class="card-head">
                    <strong>Action: stagger-children</strong>
                    <Badge variant="outline">use:gsapAnimate</Badge>
                  </div>
                {/snippet}
                <div class="row" use:gsapAnimate={'stagger-children'}>
                  <Badge variant="primary">Item 1</Badge>
                  <Badge variant="accent">Item 2</Badge>
                  <Badge variant="success">Item 3</Badge>
                  <Badge variant="warning">Item 4</Badge>
                </div>
              </Card>
            </div>
          {/key}
        </div>
      {:else if tab === 'fx'}
        <div class="stack">
          <div class="row">
            <span class="muted">Particle preset:</span>
            {#each ['stars', 'network', 'floating'] as p}
              <Button
                variant={particlePreset === p ? 'primary' : 'outline'}
                size="sm"
                onclick={() => (particlePreset = p as ParticlePreset)}
              >
                {p}
              </Button>
            {/each}
          </div>

          <ParticleField preset={particlePreset}>
            <div class="stack">
              <Badge variant="primary">tsParticles · 45 FPS cap</Badge>
              <strong>&lt;ParticleField preset="{particlePreset}" /&gt;</strong>
              <p class="muted">
                Lightweight 2D particle field with low particle count and automatic
                <code>prefers-reduced-motion</code> fallback.
              </p>
            </div>
          </ParticleField>

          <div class="showcase-grid">
            <GradientNoiseBg>
              <div class="stack">
                <Badge variant="accent">GLSL Shader</Badge>
                <strong>&lt;GradientNoiseBg /&gt;</strong>
                <p class="muted">
                  Custom WebGL value-noise shader reading <code>--ui-color-primary</code> and
                  <code>--ui-color-accent</code> at runtime.
                </p>
              </div>
            </GradientNoiseBg>

            <HoverDistortion>
              <div class="stack">
                <Badge variant="success">Interactive GLSL</Badge>
                <strong>&lt;HoverDistortion /&gt;</strong>
                <p class="muted">
                  Move your cursor over this surface to trigger the real-time WebGL ripple
                  distortion shader.
                </p>
              </div>
            </HoverDistortion>
          </div>
        </div>
      {:else if tab === 'three'}
        <div class="stack">
          <SceneBackground>
            <div class="stack">
              <Badge variant="accent">Threlte · Lazy-Loaded</Badge>
              <strong>&lt;SceneBackground /&gt;</strong>
              <p class="muted">
                Lightweight 3D geometric background (&lt;200 triangles, max DPR 1.5, SSR-safe
                client mount).
              </p>
            </div>
          </SceneBackground>

          <div class="showcase-grid">
            <Card variant="elevated">
              {#snippet header()}
                <div class="card-head">
                  <strong>&lt;VoxelGrid /&gt;</strong>
                  <Badge variant="primary">5×5 Voxels</Badge>
                </div>
              {/snippet}
              <VoxelGrid gridSize={5} />
            </Card>

            <Card variant="elevated">
              {#snippet header()}
                <div class="card-head">
                  <strong>&lt;LowPolyViewer /&gt;</strong>
                  <div class="row">
                    {#each ['icosahedron', 'octahedron', 'torus-knot'] as shape}
                      <Button
                        variant={lowPolyShape === shape ? 'primary' : 'outline'}
                        size="sm"
                        onclick={() => (lowPolyShape = shape as LowPolyShape)}
                      >
                        {shape}
                      </Button>
                    {/each}
                  </div>
                </div>
              {/snippet}
              <LowPolyViewer shape={lowPolyShape} />
            </Card>
          </div>
        </div>
      {:else}
        <div class="color-grid">
          {#each colorKeys as key}
            {@const varName = `--ui-color-${toKebab(key)}`}
            <div class="color-card">
              <div class="color-preview" style="background: var({varName});"></div>
              <div class="color-meta">
                <strong>{key}</strong>
                <code>{varName}</code>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    {/snippet}
  </Tabs>
</main>

<style>
  .container {
    max-width: 1120px;
    margin: 0 auto;
    padding: var(--ui-space-10) var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-8);
  }

  .header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: var(--ui-space-6);
    padding-bottom: var(--ui-space-6);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .eyebrow {
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-primary);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: var(--ui-space-2);
  }

  h1 {
    font-size: var(--ui-text-3xl);
    font-weight: var(--ui-weight-bold);
    line-height: var(--ui-leading-tight);
    margin-bottom: var(--ui-space-2);
  }

  .subtitle {
    color: var(--ui-color-fg-muted);
    max-width: 58ch;
  }

  .controls {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--ui-space-3);
  }

  .accent-picker {
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .swatch-dot {
    width: 20px;
    height: 20px;
    border-radius: var(--ui-radius-full);
    border: 2px solid transparent;
    cursor: pointer;
  }

  .swatch-dot.active {
    border-color: var(--ui-color-fg);
    transform: scale(1.15);
  }

  .showcase-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    gap: var(--ui-space-5);
  }

  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ui-space-2);
  }

  .muted {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  code {
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .color-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: var(--ui-space-4);
  }

  .color-card {
    background: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-lg);
    overflow: hidden;
    box-shadow: var(--ui-shadow-sm);
  }

  .color-preview {
    height: 56px;
    border-bottom: 1px solid var(--ui-color-border);
  }

  .color-meta {
    padding: var(--ui-space-3);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
    font-size: var(--ui-text-sm);
  }
</style>
