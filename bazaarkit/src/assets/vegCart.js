import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'veg-cart', name: 'Vegetable cart', footprint: [2.4, 1.8], maxTriangles: 2400 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const shade = rnd.pick([P.blue, P.red, P.green, P.purple]);

  for (const z of [-0.55, 0.55]) {
    b.cylinder(0.36, 0.36, 0.07, P.black, { at: [-0.45, 0.36, z], rot: [Math.PI / 2, 0, 0], segments: 12 });
    b.cylinder(0.1, 0.1, 0.1, P.steel, { at: [-0.45, 0.36, z], rot: [Math.PI / 2, 0, 0] });
  }
  for (const z of [-0.4, 0.4]) {
    b.box(0.08, 0.7, 0.08, P.woodDark, { at: [0.75, 0.35, z] });
    b.beam([0.85, 0.74, z], [1.18, 0.9, z], 0.06, P.woodDark);
  }
  b.box(1.9, 0.1, 1.0, P.wood, { at: [0, 0.75, 0] });
  for (const z of [-0.5, 0.5]) b.box(1.9, 0.14, 0.05, P.woodDark, { at: [0, 0.85, z] });

  const crops = [[P.red, 0.09], [P.green, 0.1], [P.orange, 0.08], [P.purple, 0.09], [P.cream, 0.11], [P.yellow, 0.08]];
  for (let i = 0; i < 4; i++) {
    const [color, r] = crops[(i + seed) % crops.length];
    const x = -0.68 + i * 0.45;
    for (const [dx, dy, dz] of [[-0.1, 0, -0.2], [0.1, 0, -0.2], [-0.1, 0, 0], [0.1, 0, 0], [-0.1, 0, 0.2], [0.1, 0, 0.2], [0, 0.12, -0.1], [0, 0.12, 0.1]]) {
      b.ball(r, color, { at: [x + dx, 0.86 + dy, dz], rot: [rnd() * 3, rnd() * 3, 0] });
    }
  }

  b.box(0.05, 1.5, 0.05, P.iron, { at: [-0.2, 1.55, -0.42] });
  b.cylinder(0.02, 0.85, 0.35, shade, { at: [-0.2, 2.4, -0.1], segments: 8 });
  b.ball(0.05, P.yellow, { at: [-0.2, 2.6, -0.1] });
  return b.build(meta.name);
}
