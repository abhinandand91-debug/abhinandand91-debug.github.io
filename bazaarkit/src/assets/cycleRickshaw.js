import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'cycle-rickshaw', name: 'Cycle rickshaw', footprint: [1.4, 2.8], maxTriangles: 1200 };

// Front wheel and handlebar point to +Z, the passenger seat is at the back.
// Three models by seed: 1 hood up, 2 hood folded back, 3 cargo rickshaw with a closed wooden box.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  // Cycled by seed, so neighbouring variations never match.
  const hood = [P.blue, P.red, P.green, P.black][seed % 4];
  const seat = [P.red, P.green, P.blue][seed % 3];
  const panel = [P.yellow, P.cream, P.teal][seed % 3];
  const frame = rnd.pick([P.iron, P.black]);
  const spokes = { hub: P.steel, segments: 14 };
  const model = (seed - 1) % 3;

  b.wheel([-0.58, 0.38, -0.7], 0.38, 0.07, spokes);
  b.wheel([0.58, 0.38, -0.7], 0.38, 0.07, spokes);
  b.wheel([0, 0.36, 1.0], 0.36, 0.07, spokes);
  b.beam([-0.58, 0.38, -0.7], [0.58, 0.38, -0.7], 0.06, P.steel);

  // frame, fork, handlebar, saddle and pedals
  b.beam([0, 0.45, -0.7], [0, 0.5, 0.35], 0.07, frame);
  b.beam([0, 0.5, 0.35], [0, 1.0, 0.72], 0.07, frame);
  b.beam([0, 0.95, 0.1], [0, 1.0, 0.72], 0.07, frame);
  b.beam([0, 0.36, 1.0], [0, 1.18, 0.66], 0.07, frame);
  b.beam([0, 0.45, -0.1], [0, 0.98, 0.1], 0.07, frame);
  b.box(0.16, 0.09, 0.32, P.woodDark, { at: [0, 1.03, 0.06] });
  b.box(0.66, 0.05, 0.05, P.steel, { at: [0, 1.18, 0.66] });
  b.beam([-0.16, 0.38, 0.34], [0.16, 0.54, 0.36], 0.04, P.steel);
  for (const [x, y] of [[-0.18, 0.37], [0.18, 0.55]]) b.box(0.12, 0.04, 0.1, P.black, { at: [x, y, 0.35] });

  // passenger seat (or cargo box) on its platform
  b.beam([0, 0.45, -0.6], [0, 0.78, -0.65], 0.08, frame);
  b.box(0.96, 0.08, 0.6, P.wood, { at: [0, 0.8, -0.65] });
  b.beam([0, 0.8, -0.4], [0, 0.45, -0.15], 0.05, frame);
  b.box(0.8, 0.04, 0.28, P.steel, { at: [0, 0.46, -0.2] });
  if (model === 2) {
    b.box(1.1, 0.85, 0.9, panel, { at: [0, 1.265, -0.7] });
    b.box(1.14, 0.06, 0.94, hood, { at: [0, 1.72, -0.7] });
    b.box(0.9, 0.3, 0.02, P.white, { at: [0, 1.3, -0.24] });
    b.box(0.6, 0.08, 0.021, P.red, { at: [0, 1.35, -0.234] });
    return b.build(meta.name);
  }
  b.box(0.92, 0.14, 0.5, seat, { at: [0, 0.91, -0.68] });
  b.box(0.92, 0.55, 0.1, seat, { at: [0, 1.2, -0.95] });
  for (const x of [-0.48, 0.48]) b.box(0.07, 0.3, 0.55, panel, { at: [x, 1.0, -0.68] });

  if (model === 1) {
    // hood folded down behind the seat back
    for (const x of [-0.47, 0.47]) b.beam([x, 1.0, -0.95], [x, 1.5, -1.05], 0.04, frame);
    b.profile([[-1.12, 1.2], [-1.16, 1.5], [-0.98, 1.58], [-0.9, 1.45], [-0.95, 1.2]], 1.04, hood);
    return b.build(meta.name);
  }

  // folding hood
  for (const x of [-0.47, 0.47]) {
    b.beam([x, 1.0, -0.95], [x, 1.9, -0.95], 0.04, frame);
    b.beam([x, 1.1, -0.45], [x, 1.9, -0.55], 0.03, frame);
  }
  b.profile([[-1.1, 1.45], [-1.14, 1.8], [-0.98, 1.98], [-0.45, 2.02], [-0.45, 1.9], [-0.92, 1.87], [-1.02, 1.74], [-1.0, 1.45]], 1.04, hood);
  b.box(1.04, 0.1, 0.04, panel, { at: [0, 1.93, -0.45] });
  return b.build(meta.name);
}
