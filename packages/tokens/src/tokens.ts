export type ThemeMode = 'light' | 'dark';

export interface ColorTokens {
  bg: string;
  bgSubtle: string;
  bgElevated: string;
  surface: string;
  surfaceHover: string;
  fg: string;
  fgMuted: string;
  fgSubtle: string;
  border: string;
  borderStrong: string;
  primary: string;
  primaryFg: string;
  primaryHover: string;
  secondary: string;
  secondaryFg: string;
  accent: string;
  accentFg: string;
  destructive: string;
  destructiveFg: string;
  success: string;
  warning: string;
  ring: string;
}

export interface ShadowTokens {
  none: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  glow: string;
}

export const lightColors: ColorTokens = {
  bg: '#ffffff',
  bgSubtle: '#f8fafc',
  bgElevated: '#ffffff',
  surface: '#f1f5f9',
  surfaceHover: '#e2e8f0',
  fg: '#0f172a',
  fgMuted: '#475569',
  fgSubtle: '#64748b',
  border: '#e2e8f0',
  borderStrong: '#cbd5e1',
  primary: '#2563eb',
  primaryFg: '#ffffff',
  primaryHover: '#1d4ed8',
  secondary: '#f1f5f9',
  secondaryFg: '#0f172a',
  accent: '#7c3aed',
  accentFg: '#ffffff',
  destructive: '#dc2626',
  destructiveFg: '#ffffff',
  success: '#16a34a',
  warning: '#d97706',
  ring: '#2563eb'
};

export const darkColors: ColorTokens = {
  bg: '#090d16',
  bgSubtle: '#0f172a',
  bgElevated: '#131c31',
  surface: '#1e293b',
  surfaceHover: '#334155',
  fg: '#f8fafc',
  fgMuted: '#94a3b8',
  fgSubtle: '#64748b',
  border: '#1e293b',
  borderStrong: '#334155',
  primary: '#3b82f6',
  primaryFg: '#ffffff',
  primaryHover: '#60a5fa',
  secondary: '#1e293b',
  secondaryFg: '#f8fafc',
  accent: '#a78bfa',
  accentFg: '#090d16',
  destructive: '#ef4444',
  destructiveFg: '#ffffff',
  success: '#22c55e',
  warning: '#f59e0b',
  ring: '#3b82f6'
};

export const lightShadows: ShadowTokens = {
  none: 'none',
  sm: '0 1px 2px 0 rgb(15 23 42 / 0.05)',
  md: '0 4px 6px -1px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.06)',
  lg: '0 10px 15px -3px rgb(15 23 42 / 0.1), 0 4px 6px -4px rgb(15 23 42 / 0.08)',
  xl: '0 20px 25px -5px rgb(15 23 42 / 0.12), 0 8px 10px -6px rgb(15 23 42 / 0.08)',
  glow: '0 0 24px rgb(37 99 235 / 0.25)'
};

export const darkShadows: ShadowTokens = {
  none: 'none',
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.35)',
  md: '0 4px 8px -1px rgb(0 0 0 / 0.45), 0 2px 4px -2px rgb(0 0 0 / 0.35)',
  lg: '0 12px 20px -3px rgb(0 0 0 / 0.55), 0 4px 8px -4px rgb(0 0 0 / 0.4)',
  xl: '0 24px 32px -5px rgb(0 0 0 / 0.65), 0 10px 14px -6px rgb(0 0 0 / 0.45)',
  glow: '0 0 28px rgb(59 130 246 / 0.35)'
};

export const spacing = {
  '0': '0rem',
  '1': '0.25rem',
  '2': '0.5rem',
  '3': '0.75rem',
  '4': '1rem',
  '5': '1.25rem',
  '6': '1.5rem',
  '8': '2rem',
  '10': '2.5rem',
  '12': '3rem',
  '16': '4rem',
  '20': '5rem',
  '24': '6rem'
} as const;

export const radius = {
  none: '0px',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px'
} as const;

export const typography = {
  fontSans: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  size: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem'
  },
  weight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  },
  leading: {
    tight: '1.2',
    snug: '1.35',
    normal: '1.5',
    relaxed: '1.65'
  }
} as const;

export const zIndex = {
  base: '0',
  dropdown: '100',
  sticky: '200',
  overlay: '300',
  modal: '400',
  popover: '500',
  toast: '600',
  tooltip: '700'
} as const;

export const motion = {
  duration: {
    instant: '0ms',
    fast: '150ms',
    normal: '260ms',
    slow: '420ms',
    slower: '650ms'
  },
  ease: {
    linear: 'linear',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
    snappy: 'cubic-bezier(0.16, 1, 0.3, 1)'
  }
} as const;

export const tokens = {
  colors: {
    light: lightColors,
    dark: darkColors
  },
  shadows: {
    light: lightShadows,
    dark: darkShadows
  },
  spacing,
  radius,
  typography,
  zIndex,
  motion
} as const;

export type Tokens = typeof tokens;
