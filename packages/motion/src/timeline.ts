import gsap from 'gsap';
import { prefersReducedMotion } from './reduced-motion.js';

export interface TimelineHelper {
  timeline: gsap.core.Timeline;
  play: () => void;
  pause: () => void;
  restart: () => void;
  reverse: () => void;
  destroy: () => void;
}

/**
 * Create a GSAP timeline that automatically respects `prefers-reduced-motion`.
 * When reduced motion is active, the timeline jumps immediately to completion.
 */
export function createTimeline(vars?: gsap.TimelineVars): TimelineHelper {
  const reduced = prefersReducedMotion();
  const timeline = gsap.timeline({
    ...vars,
    defaults: {
      duration: reduced ? 0 : 0.4,
      ease: 'power2.out',
      ...(vars?.defaults ?? {})
    }
  });

  if (reduced) {
    timeline.progress(1);
  }

  return {
    timeline,
    play: () => {
      if (prefersReducedMotion()) {
        timeline.progress(1);
      } else {
        timeline.play();
      }
    },
    pause: () => timeline.pause(),
    restart: () => {
      if (prefersReducedMotion()) {
        timeline.progress(1);
      } else {
        timeline.restart();
      }
    },
    reverse: () => {
      if (prefersReducedMotion()) {
        timeline.progress(0);
      } else {
        timeline.reverse();
      }
    },
    destroy: () => {
      timeline.kill();
    }
  };
}
