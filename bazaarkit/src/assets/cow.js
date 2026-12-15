import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'cow', name: 'Cow', footprint: [1.1, 2.5], maxTriangles: 700 };

// Three models by seed: 1 standing with a marigold garland, 2 lying down chewing,
// 3 grazing with its head lowered, a neck bell and painted horns.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [coat, patch] = [[P.white, P.jute], [P.cream, P.wood], [P.wood, P.woodDark], [P.white, P.black]][seed % 4];
  const model = (seed - 1) % 3;
  const lying = model === 1;
  const drop = lying ? 0.55 : 0; // a lying cow's body sits this much lower

  if (lying) {
    for (const x of [-1, 1]) {
      b.box(0.2, 0.16, 0.6, coat, { at: [x * 0.36, 0.08, 0.25] }); // folded front legs
      b.box(0.2, 0.2, 0.55, coat, { at: [x * 0.3, 0.1, -0.55] }); // folded hind legs
      b.box(0.2, 0.08, 0.12, P.black, { at: [x * 0.36, 0.04, 0.6] });
    }
  } else {
    for (const x of [-0.25, 0.25]) {
      for (const z of [-0.6, 0.45]) {
        b.box(0.17, 0.7, 0.19, coat, { at: [x, 0.38, z] });
        b.box(0.18, 0.1, 0.2, P.black, { at: [x, 0.05, z] });
      }
    }
  }
  b.box(0.75, 0.68, 1.45, coat, { at: [0, 1.0 - drop, -0.1] });
  b.box(0.77, 0.34, 0.45, patch, { at: [0, 1.1 - drop, -0.35] });
  b.ball(0.26, coat, { at: [0, 1.36 - drop, 0.3], scale: [1, 0.9, 1.2] }); // hump
  b.beam([0, 1.28 - drop, -0.83], [0, Math.max(0.3, 0.6 - drop), -0.98], 0.07, coat);
  b.box(0.12, 0.2, 0.12, patch, { at: [0, Math.max(0.25, 0.55 - drop), -0.98] });

  const head = model === 2 ? [0, 0.62, 1.12] : [0, 1.52 - drop, 1.0];
  b.beam([0, 1.15 - drop, 0.55], [0, head[1] + (model === 2 ? 0.15 : -0.02), head[2] - 0.1], 0.3, coat);
  b.box(0.36, 0.38, 0.4, coat, { at: head, rot: model === 2 ? [0.6, 0, 0] : [0, 0, 0] });
  const muzzle = model === 2 ? [0, head[1] - 0.2, head[2] + 0.12] : [0, head[1] - 0.12, head[2] + 0.24];
  b.box(0.28, 0.2, 0.18, P.pink, { at: muzzle });
  const horn = model === 2 ? rnd.pick([P.red, P.blue, P.orange]) : P.jute;
  for (const x of [-1, 1]) {
    b.box(0.04, 0.07, 0.02, P.black, { at: [x * 0.1, head[1] + 0.08, head[2] + 0.21] });
    b.beam([x * 0.14, head[1] + 0.18, head[2] - 0.05], [x * 0.24, head[1] + 0.4, head[2] - 0.08], 0.07, horn);
    b.box(0.22, 0.09, 0.12, patch, { at: [x * 0.29, head[1] + 0.08, head[2] - 0.08], rot: [0, 0, x * -0.35] });
  }

  if (model === 0) {
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * Math.PI;
      b.ball(0.07, i % 2 ? P.orange : P.yellow, { at: [Math.cos(a) * 0.22, 1.28 - Math.sin(a) * 0.2, 0.82] });
    }
  } else if (model === 2) {
    b.cylinder(0.08, 0.1, 0.14, P.yellow, { at: [0, 0.78, 0.72] }); // brass bell under the neck
    b.box(0.5, 0.08, 0.4, P.jute, { at: [0, 0.04, 1.18] }); // the fodder it is eating
  }
  return b.build(meta.name);
}
