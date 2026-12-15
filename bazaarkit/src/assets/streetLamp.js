import { Builder, PALETTE as P } from '../kit/core.js';

export const meta = { id: 'street-lamp', name: 'Street lamp', footprint: [0.6, 1.4], maxTriangles: 400 };

// The pole stands on the origin and the arm reaches towards +Z, over the road.
export function build() {
  const b = new Builder();
  b.cylinder(0.18, 0.24, 0.35, P.iron, { at: [0, 0.175, 0] });
  b.cylinder(0.06, 0.09, 3.2, P.teal, { at: [0, 1.95, 0] });
  b.cylinder(0.1, 0.1, 0.1, P.yellow, { at: [0, 2.5, 0] });
  b.box(0.08, 0.08, 0.9, P.teal, { at: [0, 3.52, 0.4] });
  b.box(0.06, 0.06, 0.6, P.teal, { at: [0, 3.3, 0.22], rot: [-0.75, 0, 0] });
  b.cylinder(0.08, 0.26, 0.18, P.iron, { at: [0, 3.5, 0.85] });
  b.cylinder(0.2, 0.12, 0.26, P.cream, { at: [0, 3.28, 0.85], glow: true });

  const group = b.build(meta.name);
  group.userData.light = [0, 3.1, 0.85];
  return group;
}
