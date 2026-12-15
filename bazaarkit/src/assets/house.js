import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'house', name: 'Balcony house', footprint: [4, 4], maxTriangles: 1400 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const wall = rnd.pick([P.blue, P.pink, P.yellow, P.teal, P.cream, P.purple]);
  const trim = wall === P.cream ? P.terracotta : P.white;
  const door = rnd.pick([P.green, P.woodDark, P.red].filter((c) => c !== wall));
  const floors = 2 + (seed % 2);

  b.box(3.96, 0.2, 3.2, P.paving, { at: [0, 0.1, -0.2] });
  b.box(3.9, 2.4, 2.7, wall, { at: [0, 1.4, -0.35] });
  b.box(1.2, 1.9, 0.08, trim, { at: [-0.9, 1.15, 1.02] });
  b.box(0.95, 1.75, 0.08, door, { at: [-0.9, 1.08, 1.05] });
  b.box(0.04, 1.75, 0.02, P.black, { at: [-0.9, 1.08, 1.1] });
  b.box(1.4, 0.18, 0.4, P.pavingAlt, { at: [-0.9, 0.29, 1.2] });

  const window = (x, y, lit) => {
    b.box(1.0, 1.0, 0.06, trim, { at: [x, y, 1.02] });
    b.box(0.82, 0.82, 0.06, P.glass, { at: [x, y, 1.05], glow: lit });
    b.box(0.05, 0.82, 0.03, trim, { at: [x, y, 1.09] });
  };
  window(0.9, 1.45, rnd() < 0.5);

  for (let floor = 1; floor < floors; floor++) {
    const base = 2.6 + (floor - 1) * 2.0;
    b.box(4, 0.14, 2.9, trim, { at: [0, base + 0.07, -0.35] });
    b.box(3.9, 1.86, 2.7, wall, { at: [0, base + 1.07, -0.35] });
    for (const x of [-1.05, 1.05]) window(x, base + 1.1, rnd() < 0.6);

    b.box(3.8, 0.1, 0.65, trim, { at: [0, base + 0.09, 1.32] });
    b.box(3.8, 0.07, 0.07, P.iron, { at: [0, base + 0.75, 1.6] });
    for (let x = -1.85; x <= 1.86; x += 0.37) b.box(0.04, 0.65, 0.04, P.iron, { at: [x, base + 0.45, 1.6] });
    // washing hung over the rail
    for (let i = 0; i < 3; i++) {
      if (rnd() < 0.35) continue;
      b.box(0.5, 0.5 + rnd() * 0.25, 0.03, rnd.pick([P.red, P.orange, P.green, P.pink, P.white]), { at: [-1.2 + i * 1.15, base + 0.45, 1.66] });
    }
  }

  const top = 2.6 + (floors - 1) * 2.0;
  b.box(4, 0.12, 2.9, trim, { at: [0, top + 0.06, -0.35] });
  b.box(4, 0.35, 0.15, wall, { at: [0, top + 0.29, 1.02] });
  b.box(4, 0.35, 0.15, wall, { at: [0, top + 0.29, -1.72] });
  b.cylinder(0.4, 0.4, 0.7, P.black, { at: [1.1, top + 0.47, -0.8], segments: 10 });
  return b.build(meta.name);
}
