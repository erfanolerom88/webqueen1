# Monolith — SvelteKit UI Library, Studio & Commerce Monorepo

Internal TypeScript-strict SvelteKit monorepo covering all four parts of the Master Build Plan:

1. **Strapi (CMS)** — Headless content backend + typed REST client & dynamic-zone renderer (`@ui/strapi-client`)
2. **UI Library** — Design tokens (`@ui/tokens`), Bits UI core components (`@ui/core`), GSAP motion (`@ui/motion`), tsParticles & GLSL shaders (`@ui/fx`), lazy-loaded Threlte 3D/voxel (`@ui/three`), and SEO (`@ui/seo`)
3. **Studio** — Internal visual page builder (`apps/studio`) with flex/stack layout, drag-and-drop, Undo/Redo, responsive viewports, page-level SEO panel, and restricted **Customer Content-Only Mode**
4. **Commerce Module** — Medusa.js typed client + Product, Cart, Checkout UI & Product JSON-LD (`@ui/commerce-ui`)

---

## Monorepo Layout

```text
ui-library/
├── packages/
│   ├── tokens/          # TS source of truth -> generated tokens.css (light/dark + reduced-motion)
│   ├── core/            # Token-skinned Bits UI components + combo components (QuickActionCard, WeatherDashboard)
│   ├── motion/          # GSAP action (use:gsapAnimate), createTimeline(), ScrollTrigger presets
│   ├── fx/              # tsParticles (45 FPS cap) + custom WebGL/GLSL shaders
│   ├── three/           # SSR-safe, lazy-loaded Threlte 3D (VoxelGrid, LowPolyViewer, SceneBackground)
│   ├── strapi-client/   # Typed Strapi REST client + DynamicZoneRenderer
│   ├── seo/             # SeoHead.svelte, JSON-LD builders, sitemap.xml & robots.txt helpers
│   └── commerce-ui/     # Medusa.js client + ProductCard, CartDrawer, CheckoutForm, Product JSON-LD
├── apps/
│   ├── web/             # Unified public SvelteKit website (port 5175)
│   ├── studio/          # Visual Page Builder (port 5174)
│   ├── sandbox/         # Component & token dev sandbox (port 5173)
│   └── docs/            # Histoire component playground (port 6006)
├── docker-compose.yml   # Local Postgres, Redis, Strapi & Medusa stack
├── .env.example         # Environment variable template
└── .github/workflows/   # CI pipeline (lint -> check -> build)
```

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Build tokens & typecheck the entire workspace
pnpm build
pnpm check

# 3. Run individual apps
pnpm --filter @ui/web dev       # Public Website      -> http://localhost:5175
pnpm --filter @ui/studio dev    # Studio Page Builder -> http://localhost:5174
pnpm --filter @ui/sandbox dev   # Dev Sandbox         -> http://localhost:5173
pnpm --filter @ui/docs story:dev # Histoire Docs      -> http://localhost:6006

# 4. Run full CI locally
pnpm ci
```

### Local Backends (Strapi + Medusa)

```bash
cp .env.example .env
docker compose up -d
```

---

## Engineering Conventions

- **No hardcoded colors or spacing**: Every component uses `--ui-*` CSS custom properties from `@ui/tokens`.
- **Copy-paste component merging**: To combine components (e.g. `WeatherDashboard.svelte` composing `Clock`, `Weather`, and `Calendar`), create a normal `.svelte` file in `packages/core/src/components/` — no CLI or generator required.
- **Reduced motion**: All GSAP, particle, GLSL, and 3D components respect `prefers-reduced-motion`.
- **Lazy 3D**: Never import `three` or `@threlte/core` eagerly at the root; `@ui/three` dynamically imports them inside `onMount`.
