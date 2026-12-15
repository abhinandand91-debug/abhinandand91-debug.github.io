import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'stray-dog', name: 'Stray dog', footprint: [0.5, 1.2], maxTriangles: 700 };

// Nose points to +Z.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [coat, light] = [[P.jute, P.cream], [P.wood, P.cream], [P.black, P.jute], [P.cream, P.white]][seed % 4];
  const pose = seed % 3; // 1 standing, 2 sitting, 0 lying

  // head at the given base of the neck
  const head = (y, z) => {
    b.beam([0, y - 0.04, z - 0.04], [0, y + 0.15, z + 0.08], 0.12, coat);
    b.box(0.2, 0.17, 0.19, coat, { at: [0, y + 0.18, z + 0.11] });
    b.box(0.11, 0.09, 0.15, light, { at: [0, y + 0.14, z + 0.26] });
    b.box(0.05, 0.04, 0.03, P.black, { at: [0, y + 0.18, z + 0.345] });
    for (const side of [-1, 1]) {
      b.box(0.025, 0.03, 0.02, P.black, { at: [side * 0.055, y + 0.21, z + 0.21] });
      b.cylinder(0, 0.055, 0.14, coat, { at: [side * 0.07, y + 0.32, z + 0.09], rot: [0, 0, side * -0.25], segments: 4 });
    }
  };
  const paw = (x, z) => b.box(0.09, 0.05, 0.13, light, { at: [x, 0.025, z + 0.02] });
  const curledTail = (y, z) => {
    const curl = [[0, y, z], [0, y + 0.14, z - 0.09], [0, y + 0.24, z - 0.03], [0, y + 0.22, z + 0.07]];
    for (let i = 0; i < 3; i++) b.beam(curl[i], curl[i + 1], 0.055, i === 2 ? light : coat);
  };

  if (pose === 1) {
    for (const x of [-0.09, 0.09]) {
      b.beam([x, 0.4, 0.2], [x, 0.03, 0.2], 0.065, coat);
      b.beam([x, 0.42, -0.26], [x, 0.22, -0.34], 0.085, coat);
      b.beam([x, 0.23, -0.34], [x, 0.03, -0.28], 0.06, coat);
      paw(x, 0.2);
      paw(x, -0.28);
    }
    b.box(0.24, 0.26, 0.34, coat, { at: [0, 0.46, 0.12] });
    b.box(0.2, 0.2, 0.34, coat, { at: [0, 0.47, -0.19] });
    b.box(0.14, 0.13, 0.02, light, { at: [0, 0.42, 0.286] });
    head(0.53, 0.25);
    curledTail(0.52, -0.34);
  } else if (pose === 2) {
    for (const x of [-0.08, 0.08]) {
      b.beam([x, 0.42, 0.18], [x, 0.03, 0.22], 0.065, coat);
      paw(x, 0.22);
    }
    for (const x of [-0.15, 0.15]) {
      b.box(0.1, 0.2, 0.28, coat, { at: [x, 0.14, -0.12] });
      paw(x, 0.04);
    }
    b.beam([0, 0.17, -0.18], [0, 0.52, 0.12], 0.23, coat);
    b.box(0.14, 0.2, 0.02, light, { at: [0, 0.42, 0.188], rot: [0.71, 0, 0] });
    head(0.6, 0.15);
    b.beam([0, 0.14, -0.24], [0, 0.035, -0.4], 0.06, coat);
    b.beam([0, 0.035, -0.4], [0.2, 0.035, -0.34], 0.055, coat);
  } else {
    b.box(0.26, 0.22, 0.54, coat, { at: [0, 0.11, -0.1] });
    b.box(0.2, 0.15, 0.05, light, { at: [0, 0.1, 0.19] });
    for (const x of [-0.09, 0.09]) {
      b.box(0.075, 0.07, 0.3, coat, { at: [x, 0.035, 0.29] });
      paw(x, 0.45);
    }
    for (const x of [-0.16, 0.16]) b.box(0.09, 0.14, 0.26, coat, { at: [x, 0.07, -0.22] });
    head(0.2, 0.17);
    b.beam([0, 0.07, -0.36], [0.1, 0.035, -0.55], 0.06, coat);
  }

  // a patch on the back, so no two strays look quite alike
  const patchAt = [[0, 0.6, 0.06], [0, 0.4, 0], [0, 0.22, -0.14]][[1, 2, 0].indexOf(pose)];
  if (rnd() < 0.6 && pose !== 2) b.box(0.2, 0.03, 0.16, light, { at: patchAt });

  return b.build(meta.name);
}
