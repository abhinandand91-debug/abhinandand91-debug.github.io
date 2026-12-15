import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'peepal-tree', name: 'Peepal tree', footprint: [3.8, 3.8], maxTriangles: 900 };

// With the round sitting platform (chabutra) found under trees in a bazaar.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);

  b.cylinder(1.1, 1.15, 0.45, P.paving, { at: [0, 0.225, 0], segments: 10 });
  b.cylinder(1.18, 1.18, 0.1, P.white, { at: [0, 0.5, 0], segments: 10 });
  b.cylinder(0.24, 0.38, 2.2, P.woodDark, { at: [0, 1.6, 0], segments: 7 });
  b.cylinder(0.31, 0.33, 0.14, P.red, { at: [0, 1.15, 0], segments: 7 });
  const crown = [[0, 3.9, 0, 1.1], [-0.85, 3.3, 0.2, 0.8], [0.9, 3.4, -0.2, 0.75], [0.2, 3.2, 0.8, 0.7], [-0.1, 3.3, -0.85, 0.7], [0.4, 4.5, 0.3, 0.6]];
  for (const [x, y, z, r] of crown) {
    b.beam([0, 2.5, 0], [x * 0.8, y - 0.2, z * 0.8], 0.13, P.woodDark);
    b.ball(r * (0.9 + rnd() * 0.2), rnd.pick([P.green, 0x4f9e4a, 0x6aa84f]), { at: [x, y, z], rot: [rnd() * 3, rnd() * 3, 0] });
  }
  return b.build(meta.name);
}
