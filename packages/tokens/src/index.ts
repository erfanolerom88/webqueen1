export {
  tokens,
  lightColors,
  darkColors,
  lightShadows,
  darkShadows,
  spacing,
  radius,
  typography,
  zIndex,
  motion
} from './tokens.js';

export type { ThemeMode, ColorTokens, ShadowTokens, Tokens } from './tokens.js';

import type { ThemeMode } from './tokens.js';

/**
 * Apply a runtime theme mode ("light" | "dark") by toggling `data-theme`
 * and the `.dark` class on the target root element (defaults to `document.documentElement`).
 */
export function applyTheme(mode: ThemeMode, root?: HTMLElement): void {
  const target = root ?? (typeof document !== 'undefined' ? document.documentElement : undefined);
  if (!target) return;

  target.setAttribute('data-theme', mode);
  if (mode === 'dark') {
    target.classList.add('dark');
  } else {
    target.classList.remove('dark');
  }
}

/**
 * Helper to format a CSS custom property reference with the `--ui-` prefix.
 */
export function cssVar(name: string): string {
  return `var(--ui-${name})`;
}
