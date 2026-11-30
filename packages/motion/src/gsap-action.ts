import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ActionReturn } from 'svelte/action';
import { MOTION_PRESETS, type MotionPreset } from './presets.js';
import { prefersReducedMotion } from './reduced-motion.js';

let scrollTriggerRegistered = false;

function ensureScrollTrigger(): void {
  if (!scrollTriggerRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
}

export interface GsapAnimateConfig {
  preset?: MotionPreset;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  duration?: number;
  delay?: number;
  ease?: string;
  stagger?: number;
  scrollTrigger?: boolean | ScrollTrigger.Vars;
  /** Disable animation explicitly */
  disabled?: boolean;
}

export type GsapAnimateParam = MotionPreset | GsapAnimateConfig | undefined;

function normalizeParam(param: GsapAnimateParam): GsapAnimateConfig {
  if (!param) return { preset: 'none' };
  if (typeof param === 'string') return { preset: param };
  return param;
}

/**
 * Svelte action wrapping GSAP + ScrollTrigger with automatic cleanup and
 * `prefers-reduced-motion` fallback.
 *
 * Usage:
 *   <div use:gsapAnimate={'slide-up'}>...</div>
 *   <div use:gsapAnimate={{ preset: 'stagger-children', scrollTrigger: true }}>...</div>
 */
export function gsapAnimate(
  node: HTMLElement,
  param?: GsapAnimateParam
): ActionReturn<GsapAnimateParam> {
  let ctx: gsap.Context | null = null;

  function run(currentParam?: GsapAnimateParam): void {
    ctx?.revert();
    ctx = null;

    const config = normalizeParam(currentParam);
    const presetName = config.preset ?? 'none';

    if (config.disabled || (presetName === 'none' && !config.from && !config.to)) {
      return;
    }

    // Reduced-motion fallback: ensure element is immediately visible with no motion
    if (prefersReducedMotion()) {
      gsap.set(node, { clearProps: 'transform,opacity' });
      return;
    }

    if (config.scrollTrigger) {
      ensureScrollTrigger();
    }

    const basePreset = presetName !== 'none' ? MOTION_PRESETS[presetName] : undefined;
    const fromVars: gsap.TweenVars = { ...(basePreset?.from ?? {}), ...(config.from ?? {}) };
    const toVars: gsap.TweenVars = { ...(basePreset?.to ?? {}), ...(config.to ?? {}) };

    if (config.duration !== undefined) toVars.duration = config.duration;
    if (config.delay !== undefined) toVars.delay = config.delay;
    if (config.ease !== undefined) toVars.ease = config.ease;
    if (config.stagger !== undefined) toVars.stagger = config.stagger;

    if (config.scrollTrigger) {
      toVars.scrollTrigger =
        config.scrollTrigger === true
          ? { trigger: node, start: 'top 85%', once: true }
          : { trigger: node, ...config.scrollTrigger };
    }

    ctx = gsap.context(() => {
      const target = basePreset?.staggerChildren ? Array.from(node.children) : node;
      if (Array.isArray(target) && target.length === 0) return;

      if (Object.keys(fromVars).length > 0) {
        gsap.fromTo(target, fromVars, toVars);
      } else {
        gsap.to(target, toVars);
      }
    }, node);
  }

  run(param);

  return {
    update(nextParam?: GsapAnimateParam) {
      run(nextParam);
    },
    destroy() {
      ctx?.revert();
      ctx = null;
    }
  };
}
