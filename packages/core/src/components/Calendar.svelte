<script lang="ts">
  import { gsapAnimate } from '@ui/motion';
  import type { AnimationPreset } from '../types.js';
  import Button from './Button.svelte';

  interface Props {
    selectedDate?: string;
    animation?: AnimationPreset;
    class?: string;
  }

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  let { selectedDate = $bindable(todayIso), animation = 'none', class: className = '' }: Props =
    $props();

  let viewYear = $state(today.getFullYear());
  let viewMonth = $state(today.getMonth());

  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const monthLabel = $derived(
    new Date(viewYear, viewMonth, 1).toLocaleDateString([], {
      month: 'long',
      year: 'numeric'
    })
  );

  const days = $derived.by(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string }> = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, iso: `empty-${i}` });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, iso });
    }
    return cells;
  });

  function shiftMonth(delta: number) {
    const next = new Date(viewYear, viewMonth + delta, 1);
    viewYear = next.getFullYear();
    viewMonth = next.getMonth();
  }
</script>

<div class="ui-cal {className}" use:gsapAnimate={animation}>
  <div class="ui-cal__header">
    <Button variant="ghost" size="sm" onclick={() => shiftMonth(-1)} aria-label="Previous month">
      ←
    </Button>
    <strong class="ui-cal__month">{monthLabel}</strong>
    <Button variant="ghost" size="sm" onclick={() => shiftMonth(1)} aria-label="Next month">
      →
    </Button>
  </div>

  <div class="ui-cal__grid">
    {#each weekdays as wd}
      <span class="ui-cal__wd">{wd}</span>
    {/each}

    {#each days as cell (cell.iso)}
      {#if cell.day === null}
        <span></span>
      {:else}
        <button
          type="button"
          class="ui-cal__day"
          class:ui-cal__day--today={cell.iso === todayIso}
          class:ui-cal__day--selected={cell.iso === selectedDate}
          onclick={() => (selectedDate = cell.iso)}
        >
          {cell.day}
        </button>
      {/if}
    {/each}
  </div>
</div>

<style>
  .ui-cal {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
    padding: var(--ui-space-4);
    background-color: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-sm);
  }

  .ui-cal__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .ui-cal__month {
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-semibold);
    color: var(--ui-color-fg);
  }

  .ui-cal__grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: var(--ui-space-1);
    text-align: center;
  }

  .ui-cal__wd {
    font-size: var(--ui-text-xs);
    font-weight: var(--ui-weight-medium);
    color: var(--ui-color-fg-subtle);
    padding: var(--ui-space-1) 0;
  }

  .ui-cal__day {
    border: 1px solid transparent;
    background: transparent;
    color: var(--ui-color-fg);
    border-radius: var(--ui-radius-sm);
    padding: var(--ui-space-1);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-xs);
    cursor: pointer;
    transition: background-color var(--ui-duration-fast) var(--ui-ease-out);
  }

  .ui-cal__day:hover {
    background-color: var(--ui-color-surface);
  }

  .ui-cal__day--today {
    border-color: var(--ui-color-primary);
    font-weight: var(--ui-weight-semibold);
  }

  .ui-cal__day--selected {
    background-color: var(--ui-color-primary);
    color: var(--ui-color-primary-fg);
  }
</style>
