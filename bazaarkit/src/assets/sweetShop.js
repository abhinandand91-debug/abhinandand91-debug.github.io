import { Builder, PALETTE as P, seeded } from '../kit/core.js';
import { rooftop } from '../kit/rooftop.js';

export const meta = { id: 'sweet-shop', name: 'Sweet shop', footprint: [4, 4], maxTriangles: 3200 };

const NAMES = ['मिठाई भंडार', 'अग्रवाल स्वीट्स', 'BIKANER SWEETS'];

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const wall = rnd.pick([P.yellow, P.pink, P.orange]);

  b.box(3.96, 0.2, 3, P.paving, { at: [0, 0.1, -0.2] });
  b.box(3.9, 2.4, 0.2, P.cream, { at: [0, 1.4, -1.6] });
  for (const x of [-1.8, 1.8]) b.box(0.3, 2.4, 2.6, wall, { at: [x, 1.4, -0.2] });
  for (let i = 0; i < 9; i++) b.box(0.28, 0.4, 0.2, i % 2 ? P.red : P.purple, { at: [-1.28 + i * 0.32, 1.9, -1.4] });
  b.box(3.3, 0.06, 0.35, P.wood, { at: [0, 1.67, -1.35] });

  // display counter with trays
  b.box(3.3, 0.55, 0.7, P.woodDark, { at: [0, 0.475, 0.7] });
  b.box(3.3, 0.05, 0.7, P.steel, { at: [0, 0.775, 0.7] });
  const sweets = [P.orange, P.yellow, P.white, 0x9a5b34, 0x8fbf4d];
  for (let tray = 0; tray < 5; tray++) {
    const x = -1.28 + tray * 0.64;
    b.box(0.56, 0.04, 0.55, P.steel, { at: [x, 0.82, 0.72] });
    const color = sweets[(tray + seed) % sweets.length];
    for (let i = 0; i < 9; i++) {
      b.ball(0.075, color, { at: [x - 0.16 + (i % 3) * 0.16, 0.9, 0.56 + Math.floor(i / 3) * 0.16] });
    }
    b.ball(0.075, color, { at: [x, 1.0, 0.72] });
  }
  for (let i = 0; i < 4; i++) b.box(0.03, 0.4, 0.03, P.steel, { at: [-1.63 + i * 1.087, 1.0, 1.02] });
  b.box(3.33, 0.04, 0.05, P.steel, { at: [0, 1.2, 1.02] });

  // signboard, awning, parapet
  b.box(3.96, 0.75, 2.9, wall, { at: [0, 2.95, -0.25] });
  b.sign(NAMES[seed % NAMES.length], 3.6, 0.6, 0x8c1f2b, 0xffd66b, { at: [0, 2.95, 1.21] });
  b.awning(3.9, 0.8, 0.28, P.orange, P.white, { at: [0, 2.55, 1.2], stripes: 12 });
  b.box(4, 0.14, 3.2, P.white, { at: [0, 3.39, -0.2] });
  rooftop(b, (seed - 1) % 3, 3.46, wall); // three roof models by seed: bare, water tank and dish, rooftop room
  for (let i = 0; i < 7; i++) b.box(0.35, 0.35, 0.15, wall, { at: [-1.8 + i * 0.6, 3.63, 1.2] });
  for (let i = 0; i < 11; i++) b.ball(0.07, i % 2 ? P.orange : P.yellow, { at: [-1.75 + i * 0.35, 3.38, 1.45], glow: true });

  const group = b.build(meta.name);
  group.userData.light = [0, 2.0, 0.6];
  return group;
}
