import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'flower-stall', name: 'Flower stall', footprint: [2.4, 1.8], maxTriangles: 3500 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const shade = [P.green, P.red, P.blue, P.purple][seed % 4];
  const skirt = [P.red, P.green, P.pink][seed % 3];
  const blooms = [P.orange, P.yellow, P.pink, P.white, P.red, P.purple];

  // table with a cloth skirt
  b.box(1.9, 0.08, 0.8, P.wood, { at: [0, 0.74, 0.15] });
  for (const x of [-0.88, 0.88]) {
    for (const z of [-0.18, 0.48]) b.box(0.07, 0.7, 0.07, P.woodDark, { at: [x, 0.35, z] });
  }
  b.box(1.9, 0.34, 0.03, skirt, { at: [0, 0.56, 0.555] });

  // four baskets heaped with loose flowers
  for (let i = 0; i < 4; i++) {
    const x = -0.69 + i * 0.46;
    const color = blooms[(i + seed) % blooms.length];
    b.cylinder(0.22, 0.17, 0.12, P.jute, { at: [x, 0.84, 0.2], segments: 10 });
    const heap = [[0, 0], [1.05, 0], [2.1, 0], [3.15, 0], [4.2, 0], [5.25, 0]].map(([a]) => [Math.cos(a) * 0.12, 0.92, Math.sin(a) * 0.12]);
    for (const [dx, y, dz] of [...heap, [0, 0.99, 0]]) {
      b.ball(0.085, color, { at: [x + dx, y, 0.2 + dz], rot: [rnd() * 3, rnd() * 3, 0] });
    }
  }

  // frame and canopy
  for (const x of [-1.05, 1.05]) {
    b.box(0.07, 2.2, 0.07, P.woodDark, { at: [x, 1.1, -0.55] });
    b.box(0.07, 2.08, 0.07, P.woodDark, { at: [x, 1.04, 0.55] });
  }
  b.awning(2.3, 1.35, 0.14, shade, P.white, { at: [0, 2.24, -0.65], stripes: 9 });
  b.box(2.17, 0.06, 0.06, P.woodDark, { at: [0, 2.02, 0.55] });

  // garlands hanging from the front rail
  for (let i = 0; i < 9; i++) {
    const x = -0.92 + i * 0.23;
    const color = blooms[(seed + (i % 3)) % blooms.length];
    const beads = i % 2 ? 6 : 8;
    for (let k = 0; k < beads; k++) b.ball(0.045, color, { at: [x, 1.96 - k * 0.075, 0.57], rot: [k, i, 0] });
  }

  // back rail with long garlands, and a bulb
  b.box(2.17, 0.06, 0.06, P.woodDark, { at: [0, 1.85, -0.55] });
  for (let i = 0; i < 5; i++) {
    const x = -0.72 + i * 0.36;
    for (let k = 0; k < 7; k++) b.ball(0.05, i % 2 ? P.white : P.orange, { at: [x, 1.8 - k * 0.085, -0.52], rot: [k, i, 0] });
  }
  b.box(0.015, 0.36, 0.015, P.black, { at: [0.35, 1.97, 0.12] });
  b.ball(0.06, P.yellow, { at: [0.35, 1.76, 0.12], glow: true });

  // bucket of cut stems beside the table
  b.cylinder(0.14, 0.11, 0.3, P.steel, { at: [-1.05, 0.15, 0.2] });
  for (let i = 0; i < 5; i++) {
    const tip = [-1.05 + (rnd() - 0.5) * 0.18, 0.62 + rnd() * 0.14, 0.2 + (rnd() - 0.5) * 0.2];
    b.beam([-1.05, 0.25, 0.2], tip, 0.015, P.green);
    b.ball(0.055, P.red, { at: tip });
  }

  const group = b.build(meta.name);
  group.userData.light = [0.35, 1.7, 0.12];
  return group;
}
