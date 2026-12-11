/**
 * Light-3D Performance Budget (@ui/three)
 *
 * Every scene in this package must stay within these soft limits by default:
 * - Max draw calls: 15 (prefer low object counts or InstancedMesh)
 * - Max triangles:  5,000 (low-poly / voxel aesthetic, flatShading)
 * - Max DPR:        1.5 (avoid 3x Retina fragment fill-rate spikes)
 * - Postprocessing: NONE (avoid EffectComposer / bloom stacks)
 */
export const LIGHT_3D_BUDGET = {
  maxDrawCalls: 15,
  maxTriangles: 5000,
  maxDpr: 1.5
} as const;

export type LowPolyShape = 'icosahedron' | 'octahedron' | 'torus-knot';
