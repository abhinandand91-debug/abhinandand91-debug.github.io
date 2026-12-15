import { PALETTE as P } from './core.js';

// Roof clutter for the single-storey shops, chosen by model (0, 1 or 2).
// top is the y of the flat roof's upper face; the roof spans x -2..2 and z -1.8..1.4.
export function rooftop(b, model, top, wall) {
  if (model === 1) {
    // black plastic water tank on a stand, and a dish antenna on a short mast
    for (const dx of [-0.3, 0.3]) b.box(0.1, 0.3, 0.7, P.iron, { at: [1.2 + dx, top + 0.15, -1.0] });
    b.cylinder(0.45, 0.45, 0.75, P.black, { at: [1.2, top + 0.675, -1.0], segments: 10 });
    b.cylinder(0.12, 0.45, 0.14, P.black, { at: [1.2, top + 1.12, -1.0], segments: 10 });
    b.box(0.05, 0.6, 0.05, P.steel, { at: [-1.4, top + 0.3, -1.2] });
    b.cylinder(0.32, 0.05, 0.12, P.white, { at: [-1.4, top + 0.66, -1.1], rot: [-0.9, 0, 0], segments: 10 });
  } else if (model === 2) {
    // a small rooftop room (barsati) at the back with a door, window and its own parapet
    b.box(2.2, 1.6, 1.3, wall, { at: [-0.7, top + 0.8, -1.1] });
    b.box(2.36, 0.1, 1.46, P.white, { at: [-0.7, top + 1.65, -1.1] });
    b.box(0.6, 1.2, 0.04, P.woodDark, { at: [-1.2, top + 0.6, -0.43] });
    b.box(0.6, 0.5, 0.04, P.glass, { at: [-0.2, top + 0.95, -0.43], glow: true });
    for (const x of [0.6, 1.9]) b.box(0.05, 0.5, 0.05, P.iron, { at: [x, top + 0.25, 0.9] }); // railing posts
    b.box(1.35, 0.04, 0.04, P.iron, { at: [1.25, top + 0.5, 0.9] });
  }
}
