<script lang="ts">
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset } from '../types.js';
  import Badge from './Badge.svelte';
  import Button from './Button.svelte';

  export type WeatherCondition = 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Windy';

  interface Props {
    city?: string;
    tempC?: number;
    condition?: WeatherCondition;
    humidity?: number;
    windKmh?: number;
    animation?: AnimationPreset;
    class?: string;
  }

  let {
    city = 'Istanbul',
    tempC = 17,
    condition = 'Partly Cloudy',
    humidity = 62,
    windKmh = 14,
    animation = 'none',
    class: className = ''
  }: Props = $props();

  let unit = $state<'C' | 'F'>('C');

  const displayTemp = $derived(unit === 'C' ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32));
  const conditionIcon = $derived(
    condition === 'Sunny'
      ? '☀'
      : condition === 'Partly Cloudy'
        ? '⛅'
        : condition === 'Rainy'
          ? '🌧'
          : '💨'
  );
</script>

<div class="ui-weather {className}" use:gsapAnimate={animation}>
  <div class="ui-weather__top">
    <div>
      <strong class="ui-weather__city">{city}</strong>
      <div class="ui-weather__cond">
        <Badge variant="accent">{conditionIcon} {condition}</Badge>
      </div>
    </div>
    <Button variant="ghost" size="sm" onclick={() => (unit = unit === 'C' ? 'F' : 'C')}>
      °{unit}
    </Button>
  </div>

  <div class="ui-weather__temp">{displayTemp}°{unit}</div>

  <div class="ui-weather__meta">
    <span>Humidity: <strong>{humidity}%</strong></span>
    <span>Wind: <strong>{windKmh} km/h</strong></span>
  </div>
</div>

<style>
  .ui-weather {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
    padding: var(--ui-space-5);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-sm);
  }

  .ui-weather__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .ui-weather__city {
    font-size: var(--ui-text-base);
    color: var(--ui-color-fg);
  }

  .ui-weather__cond {
    margin-top: var(--ui-space-1);
  }

  .ui-weather__temp {
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-3xl);
    font-weight: var(--ui-weight-bold);
    color: var(--ui-color-fg);
  }

  .ui-weather__meta {
    display: flex;
    gap: var(--ui-space-4);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }
</style>
