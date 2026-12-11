<script lang="ts">
  import '@ui/tokens/tokens.css';
  import { applyTheme, type ThemeMode } from '@ui/tokens';
  import { Badge, Button } from '@ui/core';

  let { children } = $props();
  let theme = $state<ThemeMode>('light');

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
  }
</script>

<div class="site-shell">
  <header class="site-nav">
    <div class="site-nav__inner">
      <a class="site-brand" href="/">
        <strong>Monolith</strong>
        <Badge variant="primary">v1</Badge>
      </a>

      <nav class="site-links">
        <a href="/">Home</a>
        <a href="/blog">CMS / Blog</a>
        <a href="/shop">Shop</a>
        <a href="/studio-preview">Studio Preview</a>
      </nav>

      <div class="site-actions">
        <Button variant="ghost" size="sm" onclick={toggleTheme}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </Button>
      </div>
    </div>
  </header>

  <main class="site-main">
    {@render children()}
  </main>

  <footer class="site-footer">
    <div class="site-footer__inner">
      <span>Built with SvelteKit · @ui/tokens · @ui/core · @ui/motion · @ui/fx · @ui/three · @ui/commerce-ui</span>
      <div class="site-footer__links">
        <a href="/sitemap.xml">sitemap.xml</a>
        <a href="/robots.txt">robots.txt</a>
      </div>
    </div>
  </footer>
</div>

<style>
  :global(*) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :global(body) {
    font-family: var(--ui-font-sans);
    background-color: var(--ui-color-bg);
    color: var(--ui-color-fg);
    line-height: var(--ui-leading-normal);
  }

  .site-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .site-nav {
    position: sticky;
    top: 0;
    z-index: var(--ui-z-sticky);
    background-color: color-mix(in srgb, var(--ui-color-bg-elevated) 88%, transparent);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--ui-color-border);
  }

  .site-nav__inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: var(--ui-space-3) var(--ui-space-6);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ui-space-4);
  }

  .site-brand {
    display: inline-flex;
    align-items: center;
    gap: var(--ui-space-2);
    text-decoration: none;
    color: var(--ui-color-fg);
    font-size: var(--ui-text-lg);
  }

  .site-links {
    display: flex;
    align-items: center;
    gap: var(--ui-space-6);
  }

  .site-links a {
    text-decoration: none;
    color: var(--ui-color-fg-muted);
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-medium);
    transition: color var(--ui-duration-fast) var(--ui-ease-out);
  }

  .site-links a:hover {
    color: var(--ui-color-fg);
  }

  .site-main {
    flex: 1;
  }

  .site-footer {
    border-top: 1px solid var(--ui-color-border);
    background-color: var(--ui-color-bg-subtle);
    margin-top: var(--ui-space-16);
  }

  .site-footer__inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: var(--ui-space-6);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--ui-space-4);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .site-footer__links {
    display: flex;
    gap: var(--ui-space-4);
  }

  .site-footer__links a {
    color: var(--ui-color-primary);
    text-decoration: none;
  }
</style>
