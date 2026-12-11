<script lang="ts">
  /**
   * WeatherDashboard — Copy-Paste Merge Pattern (§5 of ui_comp_lib.md)
   *
   * Composes Clock + Weather + Calendar directly inside packages/core
   * with a single GSAP stagger-children wrapper. No CLI or scaffolding needed.
   */
  import { gsapAnimate } from '@ui/motion';
  import Clock from './Clock.svelte';
  import Calendar from './Calendar.svelte';
  import Weather, { type WeatherCondition } from './Weather.svelte';

  interface Props {
    city?: string;
    tempC?: number;
    condition?: WeatherCondition;
    class?: string;
  }

  let {
    city = 'Istanbul',
    tempC = 17,
    condition = 'Partly Cloudy',
    class: className = ''
  }: Props = $props();
</script>

<div class="ui-weather-dash {className}" use:gsapAnimate={'stagger-children'}>
  <div class="ui-weather-dash__col">
    <Clock label="{city} Time" />
    <Weather {city} {tempC} {condition} />
  </div>
  <Calendar />
</div>

<style>
  .ui-weather-dash {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--ui-space-4);
  }

  .ui-weather-dash__col {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-4);
  }
</style>
