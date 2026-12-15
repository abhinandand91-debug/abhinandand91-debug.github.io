import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'bicycle', name: 'Bicycle', footprint: [0.7, 1.8], maxTriangles: 1200 };

const R = 0.34;

// A spoked wheel in the YZ plane: Builder.wheel is a solid disc, which reads wrong on a bicycle.
function spokedWheel(b, z) {
  const N = 12;
  const point = (i, r) => [0, R + Math.sin((i / N) * Math.PI * 2) * r, z + Math.cos((i / N) * Math.PI * 2) * r];
  // Half a step off, so a flat segment rests on the ground.
  for (let i = 0; i < N; i++) b.beam(point(i + 0.5, R - 0.02), point(i + 1.5, R - 0.02), 0.045, P.black);
  for (let i = 0; i < N; i += 2) b.beam([0, R, z], point(i + 0.5, R - 0.04), 0.012, P.steel);
  b.cylinder(0.04, 0.04, 0.12, P.steel, { at: [0, R, z], rot: [0, 0, Math.PI / 2] });
}

// Front wheel and handlebar point to +Z.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const frame = [P.black, P.green, P.red, P.blue][seed % 4];
  const load = seed % 3; // 0 bare carrier, 1 milk cans, 2 sack

  const rear = -0.53;
  const front = 0.55;
  spokedWheel(b, rear);
  spokedWheel(b, front);

  const crank = [0, 0.32, -0.05];
  const seatTop = [0, 0.84, -0.2];
  const headTop = [0, 0.88, 0.37];
  const headLow = [0, 0.72, 0.42];
  const tube = 0.045;
  b.beam(crank, seatTop, tube, frame);
  b.beam(seatTop, headTop, tube, frame);
  b.beam(crank, headLow, tube, frame);
  b.beam(headLow, headTop, 0.06, frame);
  for (const x of [-0.065, 0.065]) {
    b.beam([x, R, rear], crank, 0.03, frame);
    b.beam([x, R, rear], seatTop, 0.03, frame);
    b.beam([x, R, front], headLow, 0.03, frame);
  }
  b.box(0.16, 0.05, 0.05, frame, { at: headLow });

  // saddle
  b.beam(seatTop, [0, 0.95, -0.23], 0.03, P.steel);
  b.box(0.13, 0.06, 0.27, P.woodDark, { at: [0, 0.97, -0.23] });

  // handlebar, grips, bell and headlamp
  b.beam(headTop, [0, 1.04, 0.34], 0.035, P.steel);
  b.box(0.52, 0.03, 0.03, P.steel, { at: [0, 1.04, 0.34] });
  for (const side of [-1, 1]) {
    b.beam([side * 0.26, 1.04, 0.34], [side * 0.28, 1.04, 0.2], 0.03, P.steel);
    b.box(0.045, 0.045, 0.11, P.black, { at: [side * 0.28, 1.04, 0.18] });
  }
  b.ball(0.035, P.steel, { at: [0.15, 1.08, 0.34] });
  b.cylinder(0.07, 0.04, 0.09, P.steel, { at: [0, 0.89, 0.46], rot: [Math.PI / 2, 0, 0] });
  b.cylinder(0.055, 0.055, 0.02, P.yellow, { at: [0, 0.89, 0.51], rot: [Math.PI / 2, 0, 0], glow: true });

  // chainwheel, cranks and pedals
  b.cylinder(0.1, 0.1, 0.02, P.steel, { at: [0.06, 0.32, -0.05], rot: [0, 0, Math.PI / 2] });
  b.box(0.2, 0.05, 0.05, P.iron, { at: crank });
  b.beam([0.1, 0.32, -0.05], [0.1, 0.18, 0.02], 0.025, P.steel);
  b.beam([-0.1, 0.32, -0.05], [-0.1, 0.46, -0.12], 0.025, P.steel);
  b.box(0.11, 0.03, 0.08, P.black, { at: [0.15, 0.18, 0.02] });
  b.box(0.11, 0.03, 0.08, P.black, { at: [-0.15, 0.46, -0.12] });
  b.beam([0.06, 0.41, -0.05], [0.06, R + 0.04, rear], 0.012, P.iron);
  b.beam([0.06, 0.23, -0.05], [0.06, R - 0.04, rear], 0.012, P.iron);

  // mudguards
  for (const z of [rear, front]) {
    const arc = [[-0.31, 0.2], [-0.2, 0.34], [0, 0.39], [0.2, 0.34], [0.31, 0.2]].map(([dz, dy]) => [0, R + dy, z + dz]);
    for (let i = 0; i < arc.length - 1; i++) b.beam(arc[i], arc[i + 1], 0.055, frame);
  }

  // rear carrier
  b.box(0.18, 0.025, 0.4, P.steel, { at: [0, 0.77, -0.62] });
  for (const x of [-0.075, 0.075]) b.beam([x, R, rear], [x, 0.77, -0.72], 0.025, P.steel);
  b.beam([0, 0.77, -0.45], [0, 0.77, -0.28], 0.025, P.steel);

  if (load === 1) {
    for (const x of [-0.2, 0.2]) {
      b.cylinder(0.11, 0.11, 0.3, P.steel, { at: [x, 0.6, -0.65], segments: 6 });
      b.cylinder(0.065, 0.09, 0.1, P.iron, { at: [x, 0.8, -0.65], segments: 6 });
      b.beam([0, 0.77, -0.65], [x, 0.74, -0.65], 0.03, P.iron);
    }
  } else if (load === 2) {
    b.box(0.34, 0.24, 0.36, P.jute, { at: [0, 0.9, -0.64], rot: [0, rnd() * 0.2 - 0.1, 0] });
    b.box(0.36, 0.03, 0.05, P.woodDark, { at: [0, 1.02, -0.64] });
  }

  // kick stand
  b.beam([-0.04, 0.32, -0.12], [-0.22, 0.015, -0.2], 0.025, P.iron);

  return b.build(meta.name);
}
