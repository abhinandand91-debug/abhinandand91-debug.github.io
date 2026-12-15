import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'chai-stall', name: 'Chai stall', footprint: [2.6, 2.2], maxTriangles: 1800 };

// Three models by seed: 1 cloth awning on posts, 2 corrugated tin-roof shack, 3 open counter under a big umbrella.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const paint = [P.teal, P.blue, P.green][seed % 3];
  const cloth = [P.red, P.orange, P.pink][seed % 3];
  const model = (seed - 1) % 3;

  // counter
  b.box(2.2, 0.85, 0.75, paint, { at: [0, 0.525, 0] });
  b.box(2.36, 0.08, 0.9, P.wood, { at: [0, 0.99, 0] });
  for (let i = 0; i < 4; i++) b.box(0.4, 0.55, 0.03, P.cream, { at: [-0.78 + i * 0.52, 0.52, 0.385] });
  for (const x of [-1, 1]) b.box(0.12, 0.1, 0.6, P.woodDark, { at: [x, 0.05, 0] });

  if (model < 2) {
    // posts, roof and signboard
    for (const x of [-1.12, 1.12]) {
      b.box(0.08, 2.3, 0.08, P.woodDark, { at: [x, 1.15, -0.4] });
      b.box(0.08, 2.0, 0.08, P.woodDark, { at: [x, 1.0, 0.4] });
    }
    if (model === 0) {
      b.awning(2.5, 1.35, 0.35, cloth, P.cream, { at: [0, 2.35, -0.55] });
    } else {
      b.box(2.5, 0.05, 1.3, P.steel, { at: [0, 2.17, -0.05], rot: [0.27, 0, 0] }); // tin sheet sloping to the front
      for (let i = 0; i < 6; i++) b.box(0.04, 0.06, 1.3, P.iron, { at: [-1.0 + i * 0.4, 2.2, -0.05], rot: [0.27, 0, 0] });
      b.box(2.3, 0.3, 0.05, P.steel, { at: [0, 0.15, 0.4] }); // tin skirt round the counter foot
    }
    b.box(2.2, 0.5, 0.06, P.woodDark, { at: [0, 2.6, -0.45] });
    b.sign('चाय  CHAI', 2.1, 0.42, 0xf3bd2f, 0x6b1f18, { at: [0, 2.6, -0.41] });
  } else {
    b.box(0.06, 1.7, 0.06, P.iron, { at: [0.3, 1.88, -0.25] });
    b.cylinder(0.03, 0.95, 0.4, cloth, { at: [0.3, 2.85, 0], segments: 8 });
    b.box(0.9, 0.3, 0.04, P.woodDark, { at: [-0.7, 1.18, -0.38] }); // board standing on the counter
    b.sign('चाय', 0.84, 0.25, 0xf3bd2f, 0x6b1f18, { at: [-0.7, 1.18, -0.355] });
  }

  // stove and kettle
  b.box(0.5, 0.12, 0.4, P.iron, { at: [-0.65, 1.09, 0] });
  b.cylinder(0.12, 0.12, 0.03, P.orange, { at: [-0.65, 1.165, 0], glow: true });
  b.cylinder(0.14, 0.2, 0.3, P.steel, { at: [-0.65, 1.34, 0] });
  b.cylinder(0.08, 0.14, 0.06, P.steel, { at: [-0.65, 1.52, 0] });
  b.ball(0.04, P.black, { at: [-0.65, 1.58, 0] });
  b.cylinder(0.025, 0.045, 0.26, P.steel, { at: [-0.43, 1.4, 0], rot: [0, 0, -0.9] });

  // glasses of chai
  for (let i = 0; i < 6; i++) {
    const at = [-0.05 + (i % 3) * 0.14, 1.1, 0.12 + Math.floor(i / 3) * 0.15];
    b.cylinder(0.05, 0.038, 0.13, i < 4 ? P.terracotta : P.glass, { at, segments: 6 });
  }

  // snack jars
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 0.26;
    b.cylinder(0.11, 0.11, 0.26, rnd.pick([P.jute, P.orange, P.cream]), { at: [x, 1.16, -0.2] });
    b.cylinder(0.08, 0.08, 0.06, P.red, { at: [x, 1.32, -0.2] });
  }

  // hanging bulb, under the roof only
  if (model < 2) {
    b.box(0.015, 0.25, 0.015, P.black, { at: [0.35, 2.03, 0.35] });
    b.ball(0.08, P.cream, { at: [0.35, 1.87, 0.35], glow: true });
  }

  // customer bench
  b.box(1.4, 0.08, 0.3, P.wood, { at: [0.2, 0.45, 1.0] });
  for (const x of [-0.4, 0.8]) b.box(0.08, 0.42, 0.26, P.woodDark, { at: [x, 0.21, 1.0] });

  const group = b.build(meta.name);
  group.userData.light = [0.35, 1.8, 0.45];
  return group;
}
