let reducedMotionOverride: boolean | null = null;

/**
 * Override the system `prefers-reduced-motion` media query (useful for testing or user settings).
 * Pass `null` to restore automatic system detection.
 */
export function setReducedMotionOverride(value: boolean | null): void {
  reducedMotionOverride = value;
}

/**
 * SSR-safe check for whether reduced motion is active.
 */
export function prefersReducedMotion(): boolean {
  if (reducedMotionOverride !== null) {
    return reducedMotionOverride;
  }
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
