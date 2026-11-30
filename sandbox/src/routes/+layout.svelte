<script lang="ts">
  import '@ui/tokens/tokens.css';

  let { children } = $props();
</script>

<div class="app-shell">
  {@render children()}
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
    transition:
      background-color var(--ui-duration-normal) var(--ui-ease-out),
      color var(--ui-duration-normal) var(--ui-ease-out);
  }

  .app-shell {
    min-height: 100vh;
  }
</style>
