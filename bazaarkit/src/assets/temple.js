import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'temple', name: 'Temple shrine', footprint: [4, 4], maxTriangles: 1400 };

const GOLD = 0xe8b830;

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [wall, band] = rnd.pick([[P.white, P.red], [P.cream, P.terracotta], [P.orange, P.white]]);

  b.box(3.9, 0.35, 3.2, P.paving, { at: [0, 0.175, -0.3] });
  b.box(2.2, 0.23, 0.35, P.pavingAlt, { at: [0, 0.115, 1.45] });

  // sanctum with a dark doorway
  b.box(2.6, 2.1, 1.9, wall, { at: [0, 1.4, -0.8] });
  b.box(0.95, 1.45, 0.05, P.interior, { at: [0, 1.08, 0.17] });
  b.box(0.5, 0.2, 0.12, P.black, { at: [0, 0.55, 0.22] });
  b.ball(0.2, P.orange, { at: [0, 0.82, 0.22], scale: [1, 1.4, 0.6] });
  for (const x of [-0.17, 0.17]) b.ball(0.06, P.yellow, { at: [x, 0.43, 0.45], glow: true });

  // porch
  for (const x of [-1.15, 1.15]) {
    b.cylinder(0.12, 0.14, 2.0, band, { at: [x, 1.35, 0.9] });
    b.box(0.38, 0.15, 0.38, GOLD, { at: [x, 2.4, 0.9] });
  }
  b.box(2.9, 0.25, 1.4, wall, { at: [0, 2.6, 0.5] });
  b.box(3.0, 0.1, 1.5, band, { at: [0, 2.77, 0.5] });
  b.box(0.02, 0.35, 0.02, P.black, { at: [0, 2.3, 1.1] });
  b.cylinder(0.04, 0.13, 0.18, GOLD, { at: [0, 2.05, 1.1] });

  // tiered shikhara, pot finial and flag
  let y = 2.55;
  for (let i = 0; i < 6; i++) {
    const w = 2.4 - i * 0.33;
    b.box(w, 0.42, w * 0.75, wall, { at: [0, y + 0.21, -0.8] });
    b.box(w + 0.12, 0.1, w * 0.75 + 0.12, band, { at: [0, y + 0.46, -0.8] });
    y += 0.5;
  }
  b.cylinder(0.14, 0.3, 0.2, GOLD, { at: [0, y + 0.1, -0.8] });
  b.ball(0.2, GOLD, { at: [0, y + 0.35, -0.8] });
  b.box(0.04, 1.0, 0.04, P.woodDark, { at: [0, y + 0.9, -0.8] });
  b.profile([[-0.8, y + 1.05], [-0.8, y + 1.4], [-0.15, y + 1.22]], 0.03, P.orange);

  const group = b.build(meta.name);
  group.userData.light = [0, 1.6, 0.7];
  return group;
}
