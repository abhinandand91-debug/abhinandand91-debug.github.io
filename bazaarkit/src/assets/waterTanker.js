import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'water-tanker', name: 'Water tanker', footprint: [2.4, 5.8], maxTriangles: 2000 };

const LABELS = ['पीने का पानी', 'DRINKING WATER', 'जल सेवा'];

// Three models by seed: 1 water tanker, 2 steel milk tanker, 3 water tanker with a roof carrier and a 'HORN OK PLEASE' board.

// Nose points to +Z.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const cab = [P.red, P.orange, P.teal, P.yellow][seed % 4];
  const model = (seed - 1) % 3;
  const tank = model === 1 ? P.steel : [P.blue, P.white, P.green][seed % 3];
  const band = model === 1 ? P.iron : [P.white, P.blue, P.yellow][seed % 3];
  const label = model === 1 ? 'दूध  MILK' : LABELS[seed % LABELS.length];

  for (const z of [-1.95, -0.95, 1.85]) {
    for (const x of [-0.88, 0.88]) b.wheel([x, 0.48, z], 0.48, 0.32);
    b.box(1.5, 0.1, 0.1, P.iron, { at: [0, 0.48, z] });
  }

  // chassis and mudguards
  for (const x of [-0.45, 0.45]) b.box(0.16, 0.24, 5.2, P.iron, { at: [x, 0.74, -0.1] });
  b.box(2.1, 0.08, 2.1, P.black, { at: [0, 1.04, -1.45] });
  for (const x of [-0.5, 0.5]) b.box(0.18, 0.18, 2.1, P.iron, { at: [x, 0.94, -1.45] });

  // cab
  b.profile([[1.1, 0.85], [2.65, 0.85], [2.65, 1.7], [2.45, 2.45], [1.1, 2.45]], 2.1, cab);
  b.box(1.85, 0.62, 0.05, P.glass, { at: [0, 2.05, 2.57], rot: [-0.26, 0, 0] });
  for (const x of [-1.06, 1.06]) b.box(0.03, 0.55, 0.7, P.glass, { at: [x, 1.98, 1.85] });
  b.box(0.9, 0.35, 0.05, P.black, { at: [0, 1.25, 2.66] });
  b.box(2.2, 0.22, 0.18, P.steel, { at: [0, 0.82, 2.72] });
  for (const x of [-0.75, 0.75]) b.cylinder(0.13, 0.13, 0.08, P.cream, { at: [x, 1.25, 2.67], rot: [Math.PI / 2, 0, 0], glow: true });
  b.box(2.15, 0.1, 1.45, P.white, { at: [0, 2.5, 1.77] });

  // tank: a cylinder on its side, slightly wider than tall
  const lie = [Math.PI / 2, 0, 0];
  const oval = [1.14, 1, 0.9];
  const y = 1.83;
  b.cylinder(0.86, 0.86, 3.3, tank, { at: [0, y, -0.85], rot: lie, scale: oval, segments: 14 });
  for (const z of [-2.35, -0.85, 0.65]) b.cylinder(0.89, 0.89, 0.12, band, { at: [0, y, z], rot: lie, scale: oval, segments: 14 });
  b.cylinder(0.28, 0.28, 0.18, P.steel, { at: [0, y + 0.82, -0.3] });
  b.cylinder(0.32, 0.32, 0.05, P.iron, { at: [0, y + 0.93, -0.3] });

  // lettering on both flanks
  for (const side of [-1, 1]) {
    b.box(0.06, 0.52, 2.3, P.white, { at: [side * 0.97, y, -0.85] });
    b.sign(label, 2.2, 0.46, 0xf7f2e7, 0x1d4f9c, { at: [side * 1.005, y, -0.85], rot: [0, side * Math.PI / 2, 0] });
  }

  // rear outlet: pipe, tap wheel, hose and the usual puddle-maker
  b.box(0.16, 0.5, 0.16, P.steel, { at: [0, 1.2, -2.55] });
  b.box(0.16, 0.16, 0.34, P.steel, { at: [0, 1.0, -2.68] });
  b.cylinder(0.14, 0.14, 0.05, P.red, { at: [0, 1.17, -2.76] });
  b.beam([0, 1.0, -2.82], [0.45, 0.55, -2.82], 0.1, P.black);
  b.beam([0.45, 0.55, -2.82], [0.55, 0.08, -2.7], 0.1, P.black);
  b.cylinder(0.3, 0.3, 0.02, P.glass, { at: [0.55, 0.01, -2.7], segments: 10 });

  // rear ladder, lamps and mud flaps
  for (const x of [-0.75, -0.45]) b.beam([x, 1.0, -2.6], [x, 2.55, -2.55], 0.04, P.steel);
  for (let i = 0; i < 5; i++) b.box(0.3, 0.035, 0.035, P.steel, { at: [-0.6, 1.2 + i * 0.3, -2.59 + i * 0.01] });
  for (const x of [-0.85, 0.85]) {
    b.box(0.24, 0.12, 0.05, P.red, { at: [x, 0.98, -2.52], glow: true });
    b.box(0.34, 0.5, 0.04, P.black, { at: [x, 0.7, -2.5 - rnd() * 0.01] });
  }

  if (model === 2) {
    for (const x of [-0.9, 0.9]) b.box(0.05, 0.1, 1.3, P.steel, { at: [x, 2.6, 1.77] });
    b.box(1.5, 0.35, 0.9, P.jute, { at: [0, 2.725, 1.7] }); // tarpaulin bundle on the cab roof
    b.box(1.4, 0.4, 0.05, P.yellow, { at: [0.3, 0.98, -2.62] });
    b.sign('HORN OK PLEASE', 1.32, 0.3, 0xf3bd2f, 0xb3261e, { at: [0.3, 0.98, -2.65], rot: [0, Math.PI, 0] });
  }
  return b.build(meta.name);
}
