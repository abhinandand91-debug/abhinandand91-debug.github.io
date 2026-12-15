import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'scooter', name: 'Scooter', footprint: [0.8, 1.9], maxTriangles: 600 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const paint = rnd.pick([P.red, P.teal, P.cream, P.blue, P.yellow]);

  for (const z of [-0.62, 0.65]) b.wheel([0, 0.24, z], 0.24, 0.14);
  b.box(0.32, 0.07, 0.65, P.iron, { at: [0, 0.3, 0.05] });
  b.profile([[-0.92, 0.42], [-0.18, 0.34], [-0.2, 0.72], [-0.82, 0.76]], 0.42, paint);
  b.box(0.28, 0.12, 0.66, P.black, { at: [0, 0.82, -0.48] });
  b.profile([[0.34, 0.3], [0.48, 0.3], [0.62, 0.92], [0.5, 0.96]], 0.4, paint);
  b.box(0.2, 0.08, 0.34, paint, { at: [0, 0.52, 0.66] });
  b.beam([0, 0.9, 0.55], [0, 1.1, 0.46], 0.09, P.iron);
  b.box(0.66, 0.05, 0.05, P.black, { at: [0, 1.1, 0.46] });
  b.box(0.26, 0.18, 0.18, paint, { at: [0, 1.06, 0.52] });
  b.cylinder(0.07, 0.07, 0.05, P.cream, { at: [0, 1.06, 0.63], rot: [Math.PI / 2, 0, 0], glow: true });
  b.box(0.14, 0.08, 0.04, P.red, { at: [0, 0.65, -0.91], glow: true });
  for (const x of [-0.3, 0.3]) {
    b.beam([x, 1.1, 0.46], [x, 1.18, 0.45], 0.025, P.iron);
    b.box(0.1, 0.07, 0.03, P.steel, { at: [x, 1.2, 0.45] });
  }
  return b.build(meta.name);
}
