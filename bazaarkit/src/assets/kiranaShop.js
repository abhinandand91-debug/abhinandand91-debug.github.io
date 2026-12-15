import { Builder, PALETTE as P, seeded } from '../kit/core.js';
import { rooftop } from '../kit/rooftop.js';

export const meta = { id: 'kirana-shop', name: 'Kirana shop', footprint: [4, 4], maxTriangles: 3500 };

const NAMES = ['शर्मा किराना', 'गणेश स्टोर्स', 'LAXMI STORES', 'गुप्ता जनरल स्टोर'];
const GOODS = [P.red, P.orange, P.yellow, P.green, P.blue, P.pink, P.purple, P.white];

// 4 m wide so shops sit edge to edge on the same grid as the road tiles.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const wall = rnd.pick([P.cream, P.terracotta, P.teal, P.pink]);
  const trim = wall === P.cream ? P.green : P.white;
  const cloth = rnd.pick([P.red, P.blue, P.green, P.orange].filter((c) => c !== wall));
  const name = NAMES[seed % NAMES.length];

  // plinth, ground floor shell and shelves
  b.box(3.96, 0.2, 3, P.paving, { at: [0, 0.1, -0.2] });
  b.box(3.9, 2.4, 0.2, P.interior, { at: [0, 1.4, -1.6] });
  for (const x of [-1.8, 1.8]) b.box(0.3, 2.4, 2.6, wall, { at: [x, 1.4, -0.2] });
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 0.8 + shelf * 0.55;
    b.box(3.3, 0.05, 0.4, P.wood, { at: [0, y, -1.3] });
    for (let x = -1.5; x < 1.5; x += 0.27) {
      const h = 0.2 + rnd() * 0.18;
      b.box(0.2, h, 0.2, rnd.pick(GOODS), { at: [x, y + h / 2 + 0.025, -1.25] });
    }
  }

  // counter with jars
  b.box(2.2, 0.75, 0.45, P.wood, { at: [-0.4, 0.575, 0.75] });
  b.box(2.3, 0.07, 0.55, P.woodDark, { at: [-0.4, 0.985, 0.75] });
  for (let i = 0; i < 5; i++) {
    const x = -1.3 + i * 0.42;
    b.cylinder(0.12, 0.12, 0.28, rnd.pick(GOODS), { at: [x, 1.16, 0.75] });
    b.cylinder(0.09, 0.09, 0.05, P.steel, { at: [x, 1.325, 0.75] });
  }

  // strings of snack packets
  for (const x of [1.0, 1.3, 1.6]) {
    b.box(0.015, 1.3, 0.015, P.black, { at: [x, 1.97, 1.12] });
    for (let i = 0; i < 5; i++) {
      b.box(0.2, 0.2, 0.04, rnd.pick(GOODS), { at: [x, 2.2 - i * 0.22, 1.12], rot: [0, 0, (rnd() - 0.5) * 0.3] });
    }
  }

  // grain sacks out front
  for (const [x, color] of [[-1.55, P.yellow], [-1.05, P.red], [-0.55, P.white]]) {
    b.cylinder(0.2, 0.23, 0.42, P.jute, { at: [x, 0.21, 1.5] });
    b.cylinder(0.04, 0.19, 0.14, color, { at: [x, 0.48, 1.5] });
  }

  // signboard, awning and upper floor
  b.box(3.96, 0.65, 2.9, wall, { at: [0, 2.9, -0.25] });
  b.sign(name, 3.5, 0.5, 0x1f4e8c, 0xfff2c4, { at: [0, 2.9, 1.21] });
  b.awning(3.9, 0.8, 0.28, cloth, P.cream, { at: [0, 2.55, 1.2], stripes: 12 });
  b.box(4, 0.14, 3.2, trim, { at: [0, 3.29, -0.2] });
  b.box(3.9, 1.7, 2.7, wall, { at: [0, 4.2, -0.35] });
  for (const x of [-1.05, 1.05]) {
    b.box(1.05, 1.05, 0.06, trim, { at: [x, 4.2, 1.02] });
    b.box(0.85, 0.85, 0.06, P.glass, { at: [x, 4.2, 1.05], glow: rnd() < 0.75 });
    b.box(0.05, 0.85, 0.03, trim, { at: [x, 4.2, 1.09] });
    b.box(1.2, 0.08, 0.25, trim, { at: [x, 3.64, 1.1] });
    b.box(1.2, 0.08, 0.4, cloth, { at: [x, 4.82, 1.15], rot: [0.35, 0, 0] });
  }

  // roof, parapet and water tank
  b.box(4, 0.12, 2.9, trim, { at: [0, 5.1, -0.35] });
  b.box(4, 0.35, 0.15, wall, { at: [0, 5.33, 1.02] });
  b.box(4, 0.35, 0.15, wall, { at: [0, 5.33, -1.72] });
  // Three models by seed: 1 water tank on the roof, 2 tank plus a balcony on the upper floor, 3 rooftop room.
  const model = (seed - 1) % 3;
  if (model < 2) {
    const tankX = rnd() < 0.5 ? -1.1 : 1.1;
    for (const dx of [-0.3, 0.3]) b.box(0.1, 0.35, 0.7, P.iron, { at: [tankX + dx, 5.33, -0.7] });
    b.cylinder(0.45, 0.45, 0.75, P.black, { at: [tankX, 5.88, -0.7], segments: 10 });
    b.cylinder(0.12, 0.45, 0.14, P.black, { at: [tankX, 6.32, -0.7], segments: 10 });
  } else {
    rooftop(b, 2, 5.16, wall);
  }
  if (model === 1) {
    b.box(3.6, 0.1, 0.55, trim, { at: [0, 3.41, 1.3] }); // balcony slab on the shop roof edge
    for (let i = 0; i <= 8; i++) b.box(0.04, 0.6, 0.04, P.iron, { at: [-1.75 + i * 0.4375, 3.76, 1.54] });
    b.box(3.6, 0.05, 0.05, P.iron, { at: [0, 4.08, 1.54] });
    b.box(1.6, 0.4, 0.02, rnd.pick([P.red, P.blue, P.yellow]), { at: [0.6, 3.86, 1.57] }); // drying sari on the rail
  }

  const group = b.build(meta.name);
  group.userData.light = [0, 2.1, 0.6];
  return group;
}
