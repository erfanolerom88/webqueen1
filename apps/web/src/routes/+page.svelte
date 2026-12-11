<script lang="ts">
  import { Badge, Button, Card, WeatherDashboard } from '@ui/core';
  import { GradientNoiseBg, ParticleField } from '@ui/fx';
  import { gsapAnimate } from '@ui/motion';
  import { buildOrganizationSchema, buildWebSiteSchema, SeoHead } from '@ui/seo';
  import { VoxelGrid } from '@ui/three';

  const seoMeta = {
    title: 'Monolith — Animated SvelteKit Platform',
    description:
      'Unified SvelteKit public site powered by @ui/tokens, @ui/core, @ui/motion, @ui/fx, @ui/three, Strapi CMS, and Medusa.js Commerce.',
    canonical: 'https://example.com/',
    jsonLd: [
      buildOrganizationSchema({ name: 'Monolith Studio', url: 'https://example.com' }),
      buildWebSiteSchema({ name: 'Monolith', url: 'https://example.com' })
    ]
  };
</script>

<SeoHead meta={seoMeta} />

<div class="web-container">
  <!-- Hero Section -->
  <section class="hero">
    <ParticleField preset="network">
      <div class="hero-content" use:gsapAnimate={'slide-up'}>
        <Badge variant="primary">SvelteKit · Strapi · Medusa · Threlte</Badge>
        <h1>Design, Animate, and Ship in One Monorepo</h1>
        <p class="hero-sub">
          A performance-first SvelteKit platform combining token-skinned components, GSAP motion,
          custom GLSL shaders, lazy-loaded 3D voxels, and headless commerce.
        </p>
        <div class="hero-actions">
          <a href="/shop"><Button variant="primary" size="lg">Explore Shop</Button></a>
          <a href="/blog"><Button variant="outline" size="lg">Read CMS Demo</Button></a>
        </div>
      </div>
    </ParticleField>
  </section>

  <!-- Feature Grid -->
  <section class="section">
    <div class="feature-grid" use:gsapAnimate={'stagger-children'}>
      <Card variant="elevated">
        {#snippet header()}
          <div class="card-head">
            <strong>Design Tokens</strong>
            <Badge variant="outline">@ui/tokens</Badge>
          </div>
        {/snippet}
        <p class="muted">
          Runtime-swappable Light & Dark CSS custom properties generated from a strict TypeScript
          source of truth.
        </p>
      </Card>

      <Card variant="elevated">
        {#snippet header()}
          <div class="card-head">
            <strong>GSAP + Reduced Motion</strong>
            <Badge variant="accent">@ui/motion</Badge>
          </div>
        {/snippet}
        <p class="muted">
          Declarative Svelte actions and ScrollTrigger presets with automatic
          <code>prefers-reduced-motion</code> fallbacks.
        </p>
      </Card>

      <Card variant="elevated">
        {#snippet header()}
          <div class="card-head">
            <strong>Headless Commerce</strong>
            <Badge variant="success">@ui/commerce-ui</Badge>
          </div>
        {/snippet}
        <p class="muted">
          Medusa.js-ready Product, Cart, and Checkout UI with structured Product JSON-LD SEO out of
          the box.
        </p>
      </Card>
    </div>
  </section>

  <!-- 3D + Shader Split -->
  <section class="section two-col">
    <Card variant="elevated">
      {#snippet header()}
        <div class="card-head">
          <strong>Lazy-Loaded 3D Voxels</strong>
          <Badge variant="primary">@ui/three</Badge>
        </div>
      {/snippet}
      <VoxelGrid gridSize={5} />
    </Card>

    <GradientNoiseBg>
      <div class="shader-cta">
        <Badge variant="accent">Custom WebGL Shader</Badge>
        <h2>Ready for Studio & Strapi</h2>
        <p class="muted">
          Assemble pages visually in Studio or manage dynamic zones in Strapi CMS — every block
          renders natively with zero style drift.
        </p>
        <div>
          <a href="/blog"><Button variant="primary">View Dynamic Zone Page</Button></a>
        </div>
      </div>
    </GradientNoiseBg>
  </section>

  <!-- Live Widget Demo -->
  <section class="section">
    <h2 class="section-title">Composable Widgets</h2>
    <WeatherDashboard city="Istanbul" tempC={17} condition="Partly Cloudy" />
  </section>
</div>

<style>
  .web-container {
    max-width: 1120px;
    margin: 0 auto;
    padding: var(--ui-space-8) var(--ui-space-6);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-12);
  }

  .hero-content {
    padding: var(--ui-space-8) var(--ui-space-4);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--ui-space-4);
    max-width: 68ch;
  }

  h1 {
    font-size: var(--ui-text-4xl);
    font-weight: var(--ui-weight-bold);
    line-height: var(--ui-leading-tight);
  }

  h2 {
    font-size: var(--ui-text-2xl);
    font-weight: var(--ui-weight-semibold);
  }

  .section-title {
    margin-bottom: var(--ui-space-4);
  }

  .hero-sub,
  .muted {
    color: var(--ui-color-fg-muted);
    font-size: var(--ui-text-sm);
    line-height: var(--ui-leading-relaxed);
  }

  .hero-sub {
    font-size: var(--ui-text-base);
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-3);
    margin-top: var(--ui-space-2);
  }

  .hero-actions a,
  .shader-cta a {
    text-decoration: none;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--ui-space-5);
  }

  .two-col {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: var(--ui-space-6);
  }

  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .shader-cta {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
    padding: var(--ui-space-4) 0;
  }
</style>
