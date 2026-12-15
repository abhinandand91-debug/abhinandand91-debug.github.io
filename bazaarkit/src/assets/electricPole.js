import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'electric-pole', name: 'Electric pole', footprint: [8.1, 1], maxTriangles: 600 };

// Wires reach 4 m to each side, so poles placed every 8 m along X join up.
// Three models by seed: 1 concrete pole with a meter box and service drops,
// 2 steel rail pole with a street light and a hand-painted banner, 3 pole with a third crossarm and a cable coil.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const model = (seed - 1) % 3;
  const arms = model === 2 ? [5.4, 4.9, 4.4] : [5.4, 4.9];

  if (model === 1) {
    b.box(0.16, 5.6, 0.24, P.iron, { at: [0, 2.8, 0] });
    b.box(0.06, 5.6, 0.3, P.iron, { at: [0, 2.8, 0] });
  } else {
    b.cylinder(0.1, 0.17, 5.6, P.paving, { at: [0, 2.8, 0], segments: 6 });
  }
  for (const y of arms) {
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

  if (model === 0) {
    b.box(0.35, 0.45, 0.22, P.steel, { at: [0, 3.2, 0.22] });
    for (let i = 0; i < 4; i++) b.beam([0, 3.4, 0.22], [(rnd() - 0.5) * 0.5, 5.0, (rnd() - 0.5) * 0.5], 0.02, P.black);
  } else if (model === 1) {
    b.beam([0, 4.3, 0.1], [0, 4.6, 0.45], 0.06, P.iron); // short street-light bracket, inside the 1 m depth
    b.box(0.14, 0.06, 0.2, P.steel, { at: [0, 4.6, 0.42] });
    b.box(0.1, 0.03, 0.16, P.cream, { at: [0, 4.56, 0.42], glow: true });
    b.box(0.04, 0.9, 0.04, P.iron, { at: [0, 2.6, 0.14] });
    b.box(0.03, 0.8, 0.66, rnd.pick([P.yellow, P.orange, P.pink]), { at: [0.035, 2.6, 0.2] });
    b.box(0.032, 0.12, 0.5, P.red, { at: [0.05, 2.78, 0.2] });
    b.box(0.032, 0.06, 0.4, P.blue, { at: [0.05, 2.48, 0.2] });
  } else {
    // A coil of spare cable lashed to the pole, and a small fuse box low down.
    for (let i = 0; i < 2; i++) b.cylinder(0.24, 0.24, 0.05, P.black, { at: [0, 3.6 + i * 0.06, 0], segments: 6 });
    b.box(0.26, 0.32, 0.16, P.iron, { at: [0, 2.2, 0.17] });
    b.beam([0, 2.35, 0.2], [0, 3.6, 0.1], 0.025, P.black);
  }
  return b.build(meta.name);
}
