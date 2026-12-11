<script lang="ts">
  import '@ui/tokens/tokens.css';

  let { children } = $props();
</script>

{@render children()}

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
</style>
