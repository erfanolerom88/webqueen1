import type { ISourceOptions } from '@tsparticles/engine';

export type ParticlePreset = 'stars' | 'network' | 'floating';

/**
 * Performance-tuned tsParticles presets:
 * - Low particle count (22–36)
 * - Capped at 45 FPS to keep CPU/GPU budget light
 * - FullScreen disabled so it stays scoped to its parent container
 */
export function getParticleOptions(preset: ParticlePreset, color: string): ISourceOptions {
  const base: ISourceOptions = {
    fullScreen: { enable: false },
    fpsLimit: 45,
    detectRetina: true,
    background: { color: 'transparent' }
  };

  if (preset === 'stars') {
    return {
      ...base,
      particles: {
        number: { value: 36, density: { enable: true } },
        color: { value: color },
        opacity: {
          value: { min: 0.15, max: 0.85 },
          animation: { enable: true, speed: 0.8, sync: false }
        },
        size: { value: { min: 1, max: 2.8 } },
        move: {
          enable: true,
          speed: 0.35,
          direction: 'none',
          outModes: { default: 'out' }
        }
      }
    };
  }

  if (preset === 'network') {
    return {
      ...base,
      particles: {
        number: { value: 28, density: { enable: true } },
        color: { value: color },
        opacity: { value: 0.55 },
        size: { value: { min: 1.5, max: 3 } },
        links: {
          enable: true,
          color,
          distance: 120,
          opacity: 0.25,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.9,
          outModes: { default: 'bounce' }
        }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' }
        },
        modes: {
          grab: { distance: 130, links: { opacity: 0.45 } }
        }
      }
    };
  }

  // 'floating'
  return {
    ...base,
    particles: {
      number: { value: 22, density: { enable: true } },
      color: { value: color },
      opacity: { value: { min: 0.12, max: 0.4 } },
      size: { value: { min: 4, max: 14 } },
      move: {
        enable: true,
        speed: 0.5,
        direction: 'top',
        outModes: { default: 'out' }
      }
    }
  };
}
