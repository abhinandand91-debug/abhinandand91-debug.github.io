import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'auto-rickshaw', name: 'Auto-rickshaw', footprint: [1.6, 2.8], maxTriangles: 1200 };

// Nose points to +Z. Three models by seed: 1 passenger auto, 2 passenger auto with a roof rack,
// luggage and rolled side curtains, 3 goods carrier with an open flatbed of sacks.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [body, roof] = [[P.green, P.yellow], [P.black, P.yellow], [P.yellow, P.black]][seed % 3];
  const model = (seed - 1) % 3;
  const goods = model === 2;

  const wheel = (x, z) => {
    b.cylinder(0.27, 0.27, 0.18, P.black, { at: [x, 0.27, z], rot: [0, 0, Math.PI / 2], segments: 10 });
    b.cylinder(0.12, 0.12, 0.2, P.steel, { at: [x, 0.27, z], rot: [0, 0, Math.PI / 2], segments: 8 });
  };
  wheel(-0.62, -0.75);
  wheel(0.62, -0.75);
  wheel(0, 1.05);

  // floor, rear tub and mudguards
  b.box(1.3, 0.12, 2.0, P.iron, { at: [0, 0.4, -0.15] });
  if (goods) {
    b.box(1.4, 0.1, 1.5, P.wood, { at: [0, 0.6, -0.55] });
    for (const x of [-0.68, 0.68]) b.box(0.05, 0.35, 1.5, P.woodDark, { at: [x, 0.82, -0.55] });
    b.box(1.4, 0.35, 0.05, P.woodDark, { at: [0, 0.82, -1.28] });
  } else {
    b.profile([[-1.3, 0.55], [-0.45, 0.55], [-0.45, 1.05], [-1.18, 1.1], [-1.3, 0.9]], 1.36, body);
    b.box(1.38, 0.09, 0.78, roof, { at: [0, 0.85, -0.86] });
  }
  for (const x of [-0.62, 0.62]) b.box(0.26, 0.08, 0.66, body, { at: [x, 0.58, -0.75] });

  // nose and front mudguard
  b.profile([[0.6, 0.45], [1.1, 0.62], [1.32, 0.75], [1.2, 1.15], [0.8, 1.22], [0.6, 1.1]], 0.9, body);
  b.box(0.3, 0.08, 0.5, body, { at: [0, 0.58, 1.07] });

  // windscreen, pillars and canopy
  b.box(1.0, 0.55, 0.04, P.glass, { at: [0, 1.46, 0.74], rot: [-0.12, 0, 0] });
  for (const x of [-0.52, 0.52]) {
    b.box(0.07, 0.75, 0.07, P.black, { at: [x, 1.45, 0.72], rot: [-0.12, 0, 0] });
    if (!goods) b.box(0.07, 0.85, 0.07, P.black, { at: [x * 1.2, 1.45, -0.5] });
  }
  if (goods) {
    // short cab roof over the driver only, on two rear posts
    for (const x of [-0.55, 0.55]) b.box(0.07, 0.95, 0.07, P.black, { at: [x, 1.35, 0.15] });
    b.profile([[-0.05, 1.76], [0.85, 1.76], [0.72, 1.92], [0.35, 2.0], [0.0, 2.0]], 1.2, roof);
    for (const [x, z, c] of [[-0.35, -0.3, P.jute], [0.35, -0.35, P.cream], [-0.3, -0.95, P.cream], [0.32, -0.9, P.jute], [0, -0.62, P.jute]]) {
      b.box(0.55, 0.32, 0.45, c, { at: [x, z === -0.62 ? 1.03 : 0.81, z], rot: [0, rnd() * 0.4 - 0.2, 0] });
    }
  } else {
    b.box(1.32, 0.72, 0.07, body, { at: [0, 1.4, -1.19] });
    b.box(0.8, 0.3, 0.02, P.glass, { at: [0, 1.52, -1.235] });
    b.profile([[-1.3, 1.76], [0.85, 1.76], [0.72, 1.92], [0.35, 2.0], [-1.05, 2.0], [-1.28, 1.9]], 1.38, roof);
  }
  if (model === 1) {
    for (const x of [-0.5, 0.5]) b.box(0.04, 0.12, 1.5, P.steel, { at: [x, 2.06, -0.35] });
    for (const z of [-0.95, 0.3]) b.box(1.04, 0.04, 0.04, P.steel, { at: [0, 2.1, z] });
    b.box(1.0, 0.03, 1.3, P.iron, { at: [0, 2.105, -0.35] }); // slatted rack floor
    b.box(0.6, 0.34, 0.5, P.blue, { at: [-0.12, 2.29, -0.6] });
    b.box(0.4, 0.26, 0.4, P.red, { at: [0.25, 2.25, -0.05] });
    for (const x of [-0.69, 0.69]) b.box(0.05, 0.14, 0.95, P.jute, { at: [x, 1.82, -0.75] }); // rolled curtains
  }

  // seats and handlebar
  if (!goods) {
    b.box(1.15, 0.16, 0.45, P.red, { at: [0, 0.92, -0.9] });
    b.box(1.15, 0.5, 0.1, P.red, { at: [0, 1.22, -1.1] });
  }
  b.box(0.4, 0.14, 0.3, P.black, { at: [0, 0.9, 0.05] });
  b.box(0.12, 0.45, 0.12, P.iron, { at: [0, 0.65, 0.05] });
  b.box(0.65, 0.05, 0.05, P.black, { at: [0, 1.2, 0.55] });

  // lamps and number plate
  b.cylinder(0.11, 0.11, 0.08, P.cream, { at: [0, 0.95, 1.29], rot: [Math.PI / 2 - 0.3, 0, 0], glow: true });
  for (const x of [-0.5, 0.5]) b.box(0.16, 0.1, 0.04, P.red, { at: [x, 0.72, -1.31], glow: true });
  b.box(0.4, 0.14, 0.03, P.white, { at: [0, 0.68, -1.31] });

  return b.build(meta.name);
}
