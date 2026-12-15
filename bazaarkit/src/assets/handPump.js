import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'hand-pump', name: 'Hand pump', footprint: [1.4, 1.4], maxTriangles: 500 };

// Three models by seed: 1 pump with a steel bucket, 2 pump with a stone washing trough,
// 3 pump on a raised step with clay pots waiting to be filled.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const paint = [P.blue, P.green, P.red][seed % 3];
  const model = (seed - 1) % 3;
  const base = model === 2 ? 0.3 : 0.12;

  b.box(1.3, base, 1.3, P.pavingAlt, { at: [0, base / 2, 0] });
  if (model === 2) b.box(1.3, 0.15, 0.3, P.paving, { at: [0, 0.075, 0.5] }); // front step, inside the slab
  pump(b, paint, base - 0.12, model === 1 ? -0.05 : -0.25);

  if (model === 0) {
    b.box(0.8, 0.02, 0.5, P.glass, { at: [0, 0.13, 0.25] });
    b.cylinder(0.2, 0.15, 0.32, P.steel, { at: [0, 0.28, 0.25] });
    b.cylinder(0.17, 0.17, 0.02, P.glass, { at: [0, 0.45, 0.25] });
  } else if (model === 1) {
    b.box(1.2, 0.3, 0.42, P.paving, { at: [0, 0.27, 0.42] });
    b.box(1.04, 0.02, 0.28, P.glass, { at: [0, 0.43, 0.42] });
    b.box(0.3, 0.1, 0.2, P.blue, { at: [-0.35, 0.47, 0.42] }); // soap and a cloth on the rim
  } else {
    for (const [x, z, s] of [[-0.42, 0.35, 1], [0.42, 0.32, 0.85], [0.38, -0.4, 0.9]]) {
      b.ball(0.2 * s, rnd.pick([P.terracotta, 0xb35a3e]), { at: [x, 0.3 + 0.19 * s, z], scale: [1, 1.1, 1] });
      b.cylinder(0.07 * s, 0.09 * s, 0.08 * s, P.terracotta, { at: [x, 0.3 + 0.42 * s, z] });
    }
  }
  return b.build(meta.name);
}

// India Mark II style pump body, standing at height y on the slab, set back to z.
function pump(b, paint, y, z) {
  b.cylinder(0.1, 0.13, 0.75, paint, { at: [0, y + 0.5, z] });
  b.cylinder(0.15, 0.15, 0.3, paint, { at: [0, y + 1.0, z] });
  b.cylinder(0.04, 0.16, 0.12, paint, { at: [0, y + 1.21, z] });
  b.beam([0, y + 0.98, z + 0.1], [0, y + 0.92, z + 0.45], 0.09, paint);
  b.beam([0, y + 0.92, z + 0.45], [0, y + 0.8, z + 0.47], 0.08, paint);
  b.beam([0, y + 1.15, z - 0.05], [0, y + 1.45, z - 0.37], 0.06, P.iron);
}
