import type gsap from 'gsap';

export type MotionPreset =
  | 'none'
  | 'fade'
  | 'slide-up'
  | 'slide-down'
  | 'scale'
  | 'stagger-children';

export interface MotionPresetConfig {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  staggerChildren?: boolean;
}

export const MOTION_PRESETS: Record<Exclude<MotionPreset, 'none'>, MotionPresetConfig> = {
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.35, ease: 'power2.out' }
  },
  'slide-up': {
    from: { opacity: 0, y: 20 },
    to: { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
  },
  'slide-down': {
    from: { opacity: 0, y: -20 },
    to: { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
  },
  scale: {
    from: { opacity: 0, scale: 0.94 },
    to: { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.4)' }
  },
  'stagger-children': {
    from: { opacity: 0, y: 16 },
    to: { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
    staggerChildren: true
  }
};

export interface ScrollPresetConfig {
  preset: Exclude<MotionPreset, 'none'>;
  scrollTrigger: {
    start: string;
    end?: string;
    scrub?: boolean | number;
    once?: boolean;
  };
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
}

/**
 * Declarative ScrollTrigger presets for common page-level animations.
 */
export const scrollPresets = {
  fadeIn: {
    preset: 'slide-up',
    scrollTrigger: {
      start: 'top 85%',
      once: true
    }
  } satisfies ScrollPresetConfig,

  staggerIn: {
    preset: 'stagger-children',
    scrollTrigger: {
      start: 'top 85%',
      once: true
    }
  } satisfies ScrollPresetConfig,

  parallax: {
    preset: 'fade',
    from: { y: -24, opacity: 1 },
    to: { y: 24, opacity: 1, ease: 'none' },
    scrollTrigger: {
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.6
    }
  } satisfies ScrollPresetConfig
} as const;
