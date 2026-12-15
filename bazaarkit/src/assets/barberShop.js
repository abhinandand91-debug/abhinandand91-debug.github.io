import { Builder, PALETTE as P, seeded } from '../kit/core.js';
import { rooftop } from '../kit/rooftop.js';

export const meta = { id: 'barber-shop', name: 'Barber shop', footprint: [4, 4], maxTriangles: 2000 };

const NAMES = ['राजू हेयर सैलून', 'NEW STYLE SALOON', 'स्टार हेयर कटिंग'];

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  // Cycled by seed, so neighbouring variations never match.
  const wall = [P.blue, P.teal, P.green, P.pink][seed % 4];
  const cloth = [P.red, P.orange, P.blue][seed % 3];

  b.box(3.96, 0.2, 3, P.paving, { at: [0, 0.1, -0.2] });
  b.box(3.9, 2.4, 0.2, P.cream, { at: [0, 1.4, -1.6] });
  for (const x of [-1.8, 1.8]) b.box(0.3, 2.4, 2.6, wall, { at: [x, 1.4, -0.2] });

  // mirrors on the back wall, with a tube light above
  for (const x of [-0.75, 0.75]) {
    b.box(1.0, 1.1, 0.06, P.woodDark, { at: [x, 1.5, -1.48] });
    b.box(0.86, 0.96, 0.04, P.glass, { at: [x, 1.5, -1.44] });
    b.box(1.15, 0.07, 0.3, P.wood, { at: [x, 0.9, -1.36] });
    for (let i = 0; i < 3; i++) b.cylinder(0.05, 0.05, 0.18, rnd.pick([P.red, P.yellow, P.pink, P.white]), { at: [x - 0.3 + i * 0.3, 1.02, -1.34] });
  }
  b.box(2.4, 0.08, 0.08, P.white, { at: [0, 2.2, -1.46], glow: true });

  // barber chairs, turned sideways so they read as chairs and leave the mirrors visible
  for (const x of [-0.75, 0.75]) {
    b.cylinder(0.24, 0.3, 0.08, P.iron, { at: [x, 0.24, -0.15] });
    b.cylinder(0.07, 0.07, 0.35, P.steel, { at: [x, 0.44, -0.15] });
    b.box(0.55, 0.14, 0.55, P.red, { at: [x, 0.66, -0.15] });
    b.box(0.12, 0.7, 0.55, P.red, { at: [x - 0.3, 1.02, -0.15], rot: [0, 0, 0.15] });
    b.box(0.14, 0.14, 0.3, P.black, { at: [x - 0.37, 1.42, -0.15] });
    for (const dz of [-0.31, 0.31]) b.box(0.45, 0.07, 0.09, P.steel, { at: [x, 0.92, -0.15 + dz] });
    for (const dz of [-0.31, 0.31]) b.box(0.07, 0.22, 0.07, P.steel, { at: [x + 0.14, 0.8, -0.15 + dz] });
    b.beam([x + 0.2, 0.62, -0.15], [x + 0.45, 0.36, -0.15], 0.07, P.steel);
    b.box(0.12, 0.05, 0.36, P.steel, { at: [x + 0.47, 0.35, -0.15] });
  }

  // striped barber pole
  b.box(0.08, 0.1, 0.25, P.iron, { at: [-1.8, 1.75, 1.2] });
  b.box(0.08, 0.1, 0.25, P.iron, { at: [-1.8, 0.95, 1.2] });
  for (let i = 0; i < 9; i++) {
    b.cylinder(0.11, 0.11, 0.1, [P.red, P.white, P.blue][i % 3], { at: [-1.8, 0.95 + i * 0.1, 1.38] });
  }
  b.ball(0.12, P.steel, { at: [-1.8, 1.9, 1.38] });
  b.ball(0.1, P.steel, { at: [-1.8, 0.86, 1.38] });

  // signboard, awning and flat roof
  b.box(3.96, 0.75, 2.9, wall, { at: [0, 2.95, -0.25] });
  b.sign(NAMES[seed % NAMES.length], 3.6, 0.6, 0xf7f2e7, 0xb3261e, { at: [0, 2.95, 1.21] });
  b.awning(3.9, 0.55, 0.2, cloth, P.white, { at: [0, 2.55, 1.2], stripes: 12 });
  b.box(4, 0.14, 3.2, P.white, { at: [0, 3.39, -0.2] });
  b.box(4, 0.3, 0.15, wall, { at: [0, 3.6, 1.2] });
  rooftop(b, (seed - 1) % 3, 3.46, wall); // three roof models by seed: bare, water tank and dish, rooftop room

  const group = b.build(meta.name);
  group.userData.light = [0, 2.0, -0.6];
  return group;
}
