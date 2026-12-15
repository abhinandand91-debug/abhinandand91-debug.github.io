import { Builder, PALETTE as P, seeded } from '../kit/core.js';
import { rooftop } from '../kit/rooftop.js';

export const meta = { id: 'tailor-shop', name: 'Tailor shop', footprint: [4, 3.4], maxTriangles: 2500 };

const NAMES = ['गुप्ता टेलर्स', 'ROYAL TAILORS', 'न्यू फैशन टेलर'];

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const wall = [P.purple, P.teal, P.terracotta, P.green][seed % 4];
  const cloth = [P.pink, P.orange, P.blue][seed % 3];
  const garment = [P.red, P.blue, P.yellow, P.green][(seed + 1) % 4];
  const bolts = [P.red, P.orange, P.yellow, P.green, P.teal, P.blue, P.pink, P.purple, P.white];

  b.box(3.96, 0.2, 3, P.paving, { at: [0, 0.1, -0.2] });
  b.box(3.9, 2.4, 0.2, P.cream, { at: [0, 1.4, -1.6] });
  for (const x of [-1.8, 1.8]) b.box(0.3, 2.4, 2.6, wall, { at: [x, 1.4, -0.2] });

  // shelves of fabric bolts along the back wall
  for (const y of [0.9, 1.4, 1.9]) {
    b.box(3.3, 0.06, 0.4, P.woodDark, { at: [0, y, -1.32] });
    for (let i = 0; i < 11; i++) {
      b.box(0.24, 0.26 + rnd() * 0.1, 0.34, rnd.pick(bolts), { at: [-1.45 + i * 0.29, y + 0.17, -1.32] });
    }
  }
  b.box(2.4, 0.08, 0.08, P.white, { at: [0, 2.4, -1.46], glow: true });

  // sewing machine on its treadle table, seen side on
  const x = -0.7;
  const z = 0.75;
  b.box(1.2, 0.08, 0.6, P.wood, { at: [x, 0.92, z] });
  for (const dx of [-0.52, 0.52]) b.box(0.07, 0.68, 0.45, P.iron, { at: [x + dx, 0.54, z] });
  b.box(1.04, 0.06, 0.06, P.iron, { at: [x, 0.45, z] });
  b.box(0.5, 0.04, 0.3, P.iron, { at: [x, 0.3, z] });
  b.beam([x, 0.3, z], [x, 0.45, z], 0.05, P.iron);
  b.box(0.62, 0.08, 0.2, P.black, { at: [x, 1.0, z] });
  b.box(0.13, 0.3, 0.15, P.black, { at: [x + 0.23, 1.18, z] });
  b.box(0.62, 0.13, 0.15, P.black, { at: [x, 1.36, z] });
  b.box(0.11, 0.16, 0.13, P.black, { at: [x - 0.25, 1.23, z] });
  b.box(0.02, 0.14, 0.02, P.steel, { at: [x - 0.25, 1.1, z] });
  b.cylinder(0.13, 0.13, 0.05, P.steel, { at: [x + 0.34, 1.3, z], rot: [0, 0, Math.PI / 2] });
  b.cylinder(0.04, 0.04, 0.1, P.red, { at: [x, 1.475, z] });
  // cloth spilling over the front of the table
  b.box(0.4, 0.03, 0.4, cloth, { at: [x - 0.3, 0.975, z + 0.12] });
  b.box(0.4, 0.4, 0.03, cloth, { at: [x - 0.3, 0.78, z + 0.32] });

  // tailor's stool
  b.cylinder(0.2, 0.2, 0.07, P.wood, { at: [x, 0.65, 0.15] });
  b.cylinder(0.05, 0.14, 0.45, P.woodDark, { at: [x, 0.42, 0.15] });

  // dress form wearing a kurta
  const m = 0.95;
  b.cylinder(0.2, 0.24, 0.07, P.woodDark, { at: [m, 0.23, 1.05] });
  b.cylinder(0.04, 0.04, 0.6, P.woodDark, { at: [m, 0.55, 1.05] });
  b.cylinder(0.2, 0.3, 0.55, garment, { at: [m, 1.1, 1.05], scale: [1, 1, 0.65] });
  b.cylinder(0.27, 0.2, 0.4, garment, { at: [m, 1.57, 1.05], scale: [1, 1, 0.65] });
  for (const side of [-1, 1]) b.beam([m + side * 0.23, 1.7, 1.05], [m + side * 0.42, 1.25, 1.05], 0.11, garment);
  b.box(0.05, 0.4, 0.04, P.yellow, { at: [m, 1.55, 1.22] });
  b.cylinder(0.07, 0.09, 0.14, P.jute, { at: [m, 1.83, 1.05] });
  b.ball(0.07, P.woodDark, { at: [m, 1.94, 1.05] });

  // ready garments on a rail between the side wall and the form
  b.box(0.9, 0.04, 0.04, P.steel, { at: [1.2, 2.15, -0.5] });
  for (let i = 0; i < 3; i++) {
    const gx = 0.9 + i * 0.28;
    b.box(0.02, 0.12, 0.02, P.iron, { at: [gx, 2.08, -0.5] });
    b.box(0.24, 0.7, 0.1, bolts[(seed + i * 3) % bolts.length], { at: [gx, 1.68, -0.5] });
  }

  // rolls of cloth stacked on a low bench at the front, where the awning cannot hide them
  b.box(0.75, 0.2, 0.4, P.woodDark, { at: [0.28, 0.3, 1.15] });
  [[-0.24, 0], [0, 0], [0.24, 0], [-0.12, 1], [0.12, 1], [0, 2]].forEach(([dx, row], i) => {
    b.cylinder(0.12, 0.12, 0.62, bolts[(seed + i * 2) % bolts.length], { at: [0.28 + dx, 0.52 + row * 0.2, 1.15], rot: [Math.PI / 2, 0, 0] });
  });

  // signboard, awning and flat roof
  b.box(3.96, 0.75, 2.9, wall, { at: [0, 2.95, -0.25] });
  b.sign(NAMES[seed % NAMES.length], 3.6, 0.6, 0xf7f2e7, 0x2b3a78, { at: [0, 2.95, 1.21] });
  b.awning(3.9, 0.35, 0.15, cloth, P.white, { at: [0, 2.55, 1.2], stripes: 12 });
  b.box(4, 0.14, 3.2, P.white, { at: [0, 3.39, -0.2] });
  b.box(4, 0.3, 0.15, wall, { at: [0, 3.6, 1.2] });
  rooftop(b, (seed - 1) % 3, 3.46, wall); // three roof models by seed: bare, water tank and dish, rooftop room

  const group = b.build(meta.name);
  group.userData.light = [0, 2.0, -0.3];
  return group;
}
