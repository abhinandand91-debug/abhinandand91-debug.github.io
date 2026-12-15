import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'post-box', name: 'Post box', footprint: [0.7, 0.7], maxTriangles: 400 };

// Three models by seed: 1 round pillar box, 2 square letter box on a post, 3 square pillar with a domed hood.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const red = rnd.pick([P.red, 0xb82f2a, 0xc4392f]);
  const model = (seed - 1) % 3;

  if (model === 0) {
    const lift = rnd() * 0.12;
    b.cylinder(0.3, 0.33, 0.18, P.black, { at: [0, 0.09, 0], segments: 12 });
    b.cylinder(0.26, 0.26, 1.0 + lift, red, { at: [0, 0.68 + lift / 2, 0], segments: 12 });
    b.cylinder(0.32, 0.32, 0.08, red, { at: [0, 1.22 + lift, 0], segments: 12 });
    b.cylinder(0.12, 0.3, 0.16, red, { at: [0, 1.34 + lift, 0], segments: 12 });
    b.ball(0.07, P.black, { at: [0, 1.46 + lift, 0] });
    front(b, 0.25, 1.02 + lift, 0.72);
  } else if (model === 1) {
    b.box(0.4, 0.12, 0.4, P.paving, { at: [0, 0.06, 0] });
    b.box(0.09, 1.0, 0.09, P.iron, { at: [0, 0.62, -0.05] });
    b.box(0.5, 0.56, 0.34, red, { at: [0, 1.38, 0.02] });
    b.box(0.56, 0.06, 0.4, red, { at: [0, 1.69, 0.02] });
    b.box(0.5, 0.04, 0.12, P.black, { at: [0, 1.73, 0.08], rot: [0.25, 0, 0] });
    front(b, 0.19, 1.5, 1.24);
  } else {
    b.box(0.56, 0.16, 0.56, P.black, { at: [0, 0.08, 0] });
    b.box(0.46, 1.1, 0.46, red, { at: [0, 0.71, 0] });
    b.box(0.54, 0.08, 0.54, red, { at: [0, 1.3, 0] });
    b.cylinder(0.05, 0.36, 0.22, red, { at: [0, 1.45, 0], segments: 4, rot: [0, Math.PI / 4, 0] });
    b.box(0.47, 0.1, 0.47, P.yellow, { at: [0, 1.0, 0] }); // speed-post band
    front(b, 0.23, 1.16, 0.62);
  }
  return b.build(meta.name);
}

// Slot with its hood, the name strip and the collection-time plate, on a face at depth z.
function front(b, z, slotY, plateY) {
  b.box(0.28, 0.05, 0.05, P.black, { at: [0, slotY, z] });
  b.box(0.34, 0.04, 0.11, P.black, { at: [0, slotY + 0.06, z + 0.02] });
  b.box(0.24, 0.2, 0.04, P.white, { at: [0, plateY, z + 0.005] });
  for (let i = 0; i < 3; i++) b.box(0.18 - i * 0.03, 0.018, 0.01, P.black, { at: [0, plateY + 0.05 - i * 0.05, z + 0.028] });
  b.sign('डाक  POST', 0.34, 0.11, 0xf3bd2f, 0x6b1f18, { at: [0, slotY - 0.1, z + 0.035] });
}
