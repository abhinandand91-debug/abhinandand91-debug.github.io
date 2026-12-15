import { Builder, PALETTE as P } from '../kit/core.js';

export const meta = { id: 'street-lamp', name: 'Street lamp', footprint: [0.6, 1.4], maxTriangles: 400 };

// Three models by seed: 1 arm lamp over the road, 2 tube light on a bracket, 3 old lantern post.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const model = (seed - 1) % 3;
  const paint = [P.teal, P.green][seed % 2];
  const group = model === 0 ? armLamp(b, paint) : model === 1 ? tubeLight(b, paint) : lanternPost(b);
  return group;
}

// The pole stands on the origin and the arm reaches towards +Z, over the road.
function armLamp(b, paint) {
  b.cylinder(0.18, 0.24, 0.35, P.iron, { at: [0, 0.175, 0] });
  b.cylinder(0.06, 0.09, 3.2, paint, { at: [0, 1.95, 0] });
  b.cylinder(0.1, 0.1, 0.1, P.yellow, { at: [0, 2.5, 0] });
  b.box(0.08, 0.08, 0.9, paint, { at: [0, 3.52, 0.4] });
  b.box(0.06, 0.06, 0.6, paint, { at: [0, 3.3, 0.22], rot: [-0.75, 0, 0] });
  b.cylinder(0.08, 0.26, 0.18, P.iron, { at: [0, 3.5, 0.85] });
  b.cylinder(0.2, 0.12, 0.26, P.cream, { at: [0, 3.28, 0.85], glow: true });
  const group = b.build('Street lamp');
  group.userData.light = [0, 3.1, 0.85];
  return group;
}

// A plain municipal pole with a short bracket and a long tube-light fitting.
function tubeLight(b, paint) {
  b.box(0.36, 0.3, 0.36, P.white, { at: [0, 0.15, 0] });
  b.box(0.14, 3.9, 0.14, paint, { at: [0, 2.25, 0] });
  for (const y of [0.9, 1.1]) b.box(0.16, 0.06, 0.16, P.white, { at: [0, y, 0] });
  b.beam([0, 3.6, 0], [0, 4.0, 0.55], 0.07, paint);
  b.box(0.16, 0.07, 0.95, P.steel, { at: [0, 4.0, 0.62] });
  b.box(0.08, 0.06, 0.85, P.white, { at: [0, 3.94, 0.62], glow: true });
  const group = b.build('Street lamp');
  group.userData.light = [0, 3.7, 0.62];
  return group;
}

// A heritage post with a four-sided lantern on top and a short ladder bar.
function lanternPost(b) {
  b.cylinder(0.22, 0.26, 0.3, P.iron, { at: [0, 0.15, 0], segments: 8 });
  b.cylinder(0.12, 0.16, 0.5, P.iron, { at: [0, 0.55, 0], segments: 8 });
  b.cylinder(0.06, 0.08, 2.1, P.iron, { at: [0, 1.85, 0], segments: 8 });
  b.box(0.5, 0.05, 0.05, P.iron, { at: [0, 2.5, 0] });
  b.cylinder(0.1, 0.16, 0.1, P.yellow, { at: [0, 2.95, 0], segments: 4, rot: [0, Math.PI / 4, 0] });
  b.cylinder(0.2, 0.14, 0.42, P.cream, { at: [0, 3.21, 0], segments: 4, rot: [0, Math.PI / 4, 0], glow: true });
  b.cylinder(0.05, 0.28, 0.2, P.iron, { at: [0, 3.52, 0], segments: 4, rot: [0, Math.PI / 4, 0] });
  b.ball(0.05, P.yellow, { at: [0, 3.65, 0] });
  const group = b.build('Street lamp');
  group.userData.light = [0, 3.1, 0];
  return group;
}
