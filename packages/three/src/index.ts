// Only SSR-safe lazy-loaded wrappers are exported at the root —
// Three.js and @threlte/core are never imported eagerly.
export { default as VoxelGrid } from './components/VoxelGrid.svelte';
export { default as LowPolyViewer } from './components/LowPolyViewer.svelte';
export { default as SceneBackground } from './components/SceneBackground.svelte';

export { LIGHT_3D_BUDGET } from './budget.js';
export type { LowPolyShape } from './budget.js';
