import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'cow', name: 'Cow', footprint: [1.1, 2.5], maxTriangles: 700 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [coat, patch] = rnd.pick([[P.white, P.jute], [P.cream, P.wood], [P.wood, P.woodDark], [P.white, P.black]]);

  for (const x of [-0.25, 0.25]) {
    for (const z of [-0.6, 0.45]) {
      b.box(0.17, 0.7, 0.19, coat, { at: [x, 0.38, z] });
      b.box(0.18, 0.1, 0.2, P.black, { at: [x, 0.05, z] });
    }
  }
  b.box(0.75, 0.68, 1.45, coat, { at: [0, 1.0, -0.1] });
  b.box(0.77, 0.34, 0.45, patch, { at: [0, 1.1, -0.35] });
  b.ball(0.26, coat, { at: [0, 1.36, 0.3], scale: [1, 0.9, 1.2] }); // hump
  b.beam([0, 1.15, 0.55], [0, 1.5, 0.9], 0.3, coat);
  b.box(0.36, 0.38, 0.4, coat, { at: [0, 1.52, 1.0] });
  b.box(0.28, 0.2, 0.18, P.pink, { at: [0, 1.4, 1.24] });
  for (const x of [-1, 1]) {
    b.box(0.04, 0.07, 0.02, P.black, { at: [x * 0.1, 1.6, 1.21] });
    b.beam([x * 0.14, 1.7, 0.95], [x * 0.24, 1.92, 0.92], 0.07, P.jute);
    b.box(0.22, 0.09, 0.12, patch, { at: [x * 0.29, 1.6, 0.92], rot: [0, 0, x * -0.35] });
  }
  b.beam([0, 1.28, -0.83], [0, 0.6, -0.98], 0.07, coat);
  b.box(0.12, 0.2, 0.12, patch, { at: [0, 0.55, -0.98] });
  // marigold garland
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * Math.PI;
    b.ball(0.07, i % 2 ? P.orange : P.yellow, { at: [Math.cos(a) * 0.22, 1.28 - Math.sin(a) * 0.2, 0.82] });
  }
  return b.build(meta.name);
}
