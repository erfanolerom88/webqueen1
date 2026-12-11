<script lang="ts">
  import { onMount } from 'svelte';
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset } from '../types.js';
  import Badge from './Badge.svelte';
  import Button from './Button.svelte';

  interface Props {
    label?: string;
    use24Hour?: boolean;
    showSeconds?: boolean;
    animation?: AnimationPreset;
    class?: string;
  }

  let {
    label = 'Local Time',
    use24Hour = $bindable(true),
    showSeconds = true,
    animation = 'none',
    class: className = ''
  }: Props = $props();

  let now = $state(new Date());

  onMount(() => {
    const id = setInterval(() => {
      now = new Date();
    }, 1000);
    return () => clearInterval(id);
  });

  const formattedTime = $derived(
    now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      ...(showSeconds ? { second: '2-digit' } : {}),
      hour12: !use24Hour
    })
  );

  const formattedDate = $derived(
    now.toLocaleDateString([], {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    })
  );
</script>

<div class="ui-clock {className}" use:gsapAnimate={animation}>
  <div class="ui-clock__top">
    <Badge variant="outline">{label}</Badge>
    <Button variant="ghost" size="sm" onclick={() => (use24Hour = !use24Hour)}>
      {use24Hour ? '24h' : '12h'}
    </Button>
  </div>

  <div class="ui-clock__time">{formattedTime}</div>
  <div class="ui-clock__date">{formattedDate}</div>
</div>

<style>
  .ui-clock {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-2);
    padding: var(--ui-space-5);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-sm);
  }

  .ui-clock__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .ui-clock__time {
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-3xl);
    font-weight: var(--ui-weight-bold);
    color: var(--ui-color-fg);
    letter-spacing: -0.02em;
  }

  .ui-clock__date {
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg-muted);
  }
</style>
