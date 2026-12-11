export { default as Button } from './components/Button.svelte';
export { default as Badge } from './components/Badge.svelte';
export { default as Card } from './components/Card.svelte';
export { default as Input } from './components/Input.svelte';
export { default as Select } from './components/Select.svelte';
export { default as Dialog } from './components/Dialog.svelte';
export { default as Tabs } from './components/Tabs.svelte';
export { default as Tooltip } from './components/Tooltip.svelte';
export { default as Menu } from './components/Menu.svelte';
export { default as Clock } from './components/Clock.svelte';
export { default as Calendar } from './components/Calendar.svelte';
export { default as Weather } from './components/Weather.svelte';

// Combo components demonstrating the copy-paste merge pattern
export { default as QuickActionCard } from './components/QuickActionCard.svelte';
export { default as WeatherDashboard } from './components/WeatherDashboard.svelte';

export type { WeatherCondition } from './components/Weather.svelte';

export type {
  AnimationPreset,
  ComponentSize,
  SelectOption,
  TabItem,
  MenuItem
} from './types.js';
