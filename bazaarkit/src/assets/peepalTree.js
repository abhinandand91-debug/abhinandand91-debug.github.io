import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'peepal-tree', name: 'Peepal tree', footprint: [3.8, 3.8], maxTriangles: 900 };

// Three models by seed: 1 old tree on a round sitting platform (chabutra),
// 2 sacred tree with thread-wrapped trunk and a small roadside shrine stone, 3 young tree in a brick guard.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const model = (seed - 1) % 3;
  const leaves = () => rnd.pick([P.green, 0x4f9e4a, 0x6aa84f]);

  if (model === 0) {
    b.cylinder(1.1, 1.15, 0.45, P.paving, { at: [0, 0.225, 0], segments: 10 });
    b.cylinder(1.18, 1.18, 0.1, P.white, { at: [0, 0.5, 0], segments: 10 });
    b.cylinder(0.24, 0.38, 2.2, P.woodDark, { at: [0, 1.6, 0], segments: 7 });
    b.cylinder(0.31, 0.33, 0.14, P.red, { at: [0, 1.15, 0], segments: 7 });
    crown(b, rnd, leaves, 1, 0);
  } else if (model === 1) {
    b.cylinder(0.3, 0.5, 2.95, P.woodDark, { at: [0, 1.475, 0], segments: 7 });
    for (const [x, z] of [[0.45, 0.2], [-0.4, 0.3], [0.1, -0.5]]) b.beam([0, 0.6, 0], [x, 0.1, z], 0.16, P.woodDark); // roots
    for (let i = 0; i < 4; i++) b.cylinder(0.39 - i * 0.01, 0.4 - i * 0.01, 0.06, i % 2 ? P.red : P.yellow, { at: [0, 0.9 + i * 0.1, 0], segments: 7 });
    b.box(0.9, 0.12, 0.6, P.paving, { at: [0, 0.06, 0.85] });
    b.box(0.22, 0.4, 0.2, P.orange, { at: [0, 0.32, 0.9] }); // vermilion-painted stone
    b.ball(0.05, P.yellow, { at: [-0.25, 0.17, 1.0] });
    b.ball(0.05, P.orange, { at: [0.25, 0.17, 1.0] });
    crown(b, rnd, leaves, 1.15, 0.3);
  } else {
    // Round brick tree guard with gaps, and a thinner, smaller crown.
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      b.box(0.32, 1.0, 0.1, P.terracotta, { at: [Math.cos(a) * 0.55, 0.5, Math.sin(a) * 0.55], rot: [0, -a + Math.PI / 2, 0] });
    }
    b.cylinder(0.6, 0.6, 0.08, P.white, { at: [0, 1.04, 0], segments: 8 });
    b.cylinder(0.1, 0.16, 2.6, P.wood, { at: [0, 1.3, 0], segments: 6 });
    b.box(0.1, 0.04, 0.9, P.woodDark, { at: [0, 0.5, 0] });
    crown(b, rnd, leaves, 0.65, -0.5);
  }
  return b.build(meta.name);
}

// Branches and leaf balls; size scales the spread, lift raises or lowers the whole crown.
function crown(b, rnd, leaves, size, lift) {
  const balls = [[0, 3.9, 0, 1.1], [-0.85, 3.3, 0.2, 0.8], [0.9, 3.4, -0.2, 0.75], [0.2, 3.2, 0.8, 0.7], [-0.1, 3.3, -0.85, 0.7], [0.4, 4.5, 0.3, 0.6]];
  const fork = 2.5 + lift;
  for (const [x, y, z, r] of balls) {
    const top = [x * size, fork + (y - 2.5) * size, z * size];
    b.beam([0, fork, 0], [top[0] * 0.8, top[1] - 0.2 * size, top[2] * 0.8], 0.13 * size, P.woodDark);
    b.ball(r * size * (0.9 + rnd() * 0.2), leaves(), { at: top, rot: [rnd() * 3, rnd() * 3, 0] });
  }
}
