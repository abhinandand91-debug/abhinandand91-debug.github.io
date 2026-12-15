import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'pani-puri-cart', name: 'Pani puri cart', footprint: [2, 1.4], maxTriangles: 1600 };

// Three models by seed: 1 pani puri cart, 2 the same under a big umbrella, 3 a chaat cart with a stove, kadhai and a stool.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const paint = [P.red, P.orange, P.blue][seed % 3];
  const model = (seed - 1) % 3;

  for (const x of [-0.65, 0.65]) b.wheel([x * 1.3, 0.3, 0], 0.3, 0.08);
  b.box(1.5, 0.55, 0.8, paint, { at: [0, 0.65, 0] });
  b.box(1.6, 0.07, 0.95, P.steel, { at: [0, 0.96, 0] });
  for (const x of [-0.55, 0.55]) b.box(0.08, 0.4, 0.5, P.iron, { at: [x, 0.2, 0] });

  // glass case of puris
  for (const x of [-0.7, 0]) for (const z of [-0.3, 0.3]) b.box(0.04, 0.55, 0.04, P.steel, { at: [x, 1.27, z] });
  b.box(0.74, 0.04, 0.64, P.steel, { at: [-0.35, 1.56, 0] });
  for (let i = 0; i < 24; i++) {
    const row = Math.floor(i / 12);
    b.ball(0.08, P.jute, { at: [-0.6 + (i % 4) * 0.17 + row * 0.04, 1.07 + row * 0.12, -0.17 + (Math.floor(i / 4) % 3) * 0.17], rot: [rnd() * 3, rnd() * 3, 0] });
  }

  // matka of pani under a red cloth
  b.cylinder(0.13, 0.22, 0.2, P.terracotta, { at: [0.42, 1.09, 0] });
  b.cylinder(0.22, 0.15, 0.16, P.terracotta, { at: [0.42, 1.27, 0] });
  b.cylinder(0.13, 0.19, 0.09, P.red, { at: [0.42, 1.39, 0] });

  for (const x of [-0.76, 0.76]) b.box(0.05, 1.15, 0.05, P.woodDark, { at: [x, 1.55, -0.38] });
  b.box(1.7, 0.4, 0.05, P.woodDark, { at: [0, 2.2, -0.38] });
  b.sign('पानी पूरी', 1.6, 0.34, 0xf7f2e7, 0xb3261e, { at: [0, 2.2, -0.35] });
  b.ball(0.07, P.cream, { at: [0.45, 1.93, -0.3], glow: true });

  if (model === 1) {
    b.box(0.05, 1.3, 0.05, P.iron, { at: [0.3, 1.64, 0.3] });
    b.cylinder(0.03, 0.6, 0.32, rnd.pick([P.yellow, P.green, P.blue]), { at: [0.3, 2.45, 0.3], segments: 8 });
  } else if (model === 2) {
    b.cylinder(0.14, 0.14, 0.1, P.iron, { at: [0.42, 1.04, 0.3], segments: 8 }); // stove
    b.cylinder(0.22, 0.12, 0.12, P.black, { at: [0.42, 1.15, 0.3], segments: 10 }); // kadhai
    b.cylinder(0.19, 0.19, 0.02, P.orange, { at: [0.42, 1.2, 0.3], segments: 10 });
    b.cylinder(0.15, 0.17, 0.35, P.steel, { at: [-0.75, 0.175, 0.55], segments: 8 }); // stool
  }
  const group = b.build(meta.name);
  group.userData.light = [0.45, 1.85, 0.1];
  return group;
}
