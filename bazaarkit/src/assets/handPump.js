import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'hand-pump', name: 'Hand pump', footprint: [1.4, 1.4], maxTriangles: 500 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const paint = rnd.pick([P.blue, P.green, P.red]);

  b.box(1.3, 0.12, 1.3, P.pavingAlt, { at: [0, 0.06, 0] });
  b.box(0.8, 0.02, 0.5, P.glass, { at: [0, 0.13, 0.25] });
  b.cylinder(0.1, 0.13, 0.75, paint, { at: [0, 0.5, -0.25] });
  b.cylinder(0.15, 0.15, 0.3, paint, { at: [0, 1.0, -0.25] });
  b.cylinder(0.04, 0.16, 0.12, paint, { at: [0, 1.21, -0.25] });
  b.beam([0, 0.98, -0.15], [0, 0.92, 0.2], 0.09, paint);
  b.beam([0, 0.92, 0.2], [0, 0.8, 0.22], 0.08, paint);
  b.beam([0, 1.15, -0.3], [0, 1.45, -0.62], 0.06, P.iron);
  b.cylinder(0.2, 0.15, 0.32, P.steel, { at: [0, 0.28, 0.25] });
  b.cylinder(0.17, 0.17, 0.02, P.glass, { at: [0, 0.45, 0.25] });
  return b.build(meta.name);
}
