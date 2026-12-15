import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'electric-pole', name: 'Electric pole', footprint: [8.1, 1], maxTriangles: 600 };

// Wires reach 4 m to each side, so poles placed every 8 m along X join up.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);

  b.cylinder(0.1, 0.17, 5.6, P.paving, { at: [0, 2.8, 0], segments: 6 });
  for (const y of [5.4, 4.9]) {
    b.box(0.1, 0.09, 0.9, P.iron, { at: [0, y, 0] });
    for (const z of [-0.38, 0.38]) {
      b.cylinder(0.05, 0.05, 0.12, P.white, { at: [0, y + 0.1, z], segments: 6 });
      const sag = 0.22 + rnd() * 0.12;
      for (const side of [-1, 1]) {
        b.beam([0, y + 0.14, z], [side * 2, y + 0.14 - sag * 0.75, z], 0.02, P.black);
        b.beam([side * 2, y + 0.14 - sag * 0.75, z], [side * 4, y + 0.14 - sag, z], 0.02, P.black);
      }
    }
  }
  b.box(0.35, 0.45, 0.22, P.steel, { at: [0, 3.2, 0.22] });
  for (let i = 0; i < 4; i++) {
    b.beam([0, 3.4, 0.22], [(rnd() - 0.5) * 0.5, 5.0, (rnd() - 0.5) * 0.5], 0.02, P.black);
  }
  return b.build(meta.name);
}
