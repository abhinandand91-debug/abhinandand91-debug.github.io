import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'post-box', name: 'Post box', footprint: [0.7, 0.7], maxTriangles: 400 };

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const red = rnd.pick([P.red, 0xb82f2a, 0xc4392f]);
  const lift = rnd() * 0.12;

  b.cylinder(0.3, 0.33, 0.18, P.black, { at: [0, 0.09, 0], segments: 12 });
  b.cylinder(0.26, 0.26, 1.0 + lift, red, { at: [0, 0.68 + lift / 2, 0], segments: 12 });
  b.cylinder(0.32, 0.32, 0.08, red, { at: [0, 1.22 + lift, 0], segments: 12 });
  b.cylinder(0.12, 0.3, 0.16, red, { at: [0, 1.34 + lift, 0], segments: 12 });
  b.ball(0.07, P.black, { at: [0, 1.46 + lift, 0] });

  // slot with its hood, and the collection-time plate
  b.box(0.28, 0.05, 0.05, P.black, { at: [0, 1.02 + lift, 0.25] });
  b.box(0.34, 0.04, 0.11, P.black, { at: [0, 1.08 + lift, 0.27] });
  b.box(0.24, 0.2, 0.04, P.white, { at: [0, 0.72, 0.255] });
  for (let i = 0; i < 3; i++) b.box(0.18 - i * 0.03, 0.018, 0.01, P.black, { at: [0, 0.77 - i * 0.05, 0.278] });
  b.sign('डाक  POST', 0.34, 0.11, 0xf3bd2f, 0x6b1f18, { at: [0, 0.92 + lift, 0.285] });
  return b.build(meta.name);
}
