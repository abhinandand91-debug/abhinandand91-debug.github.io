import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'temple', name: 'Temple shrine', footprint: [4, 4], maxTriangles: 1400 };

const GOLD = 0xe8b830;

export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const [wall, band] = [[P.white, P.red], [P.cream, P.terracotta], [P.orange, P.white]][seed % 3];
  const model = (seed - 1) % 3; // 1 tiered shikhara, 2 dome with corner kiosks, 3 sloped tile roof with a bell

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

  let y = 2.55;
  if (model === 0) {
    // tiered shikhara
    for (let i = 0; i < 6; i++) {
      const w = 2.4 - i * 0.33;
      b.box(w, 0.42, w * 0.75, wall, { at: [0, y + 0.21, -0.8] });
      b.box(w + 0.12, 0.1, w * 0.75 + 0.12, band, { at: [0, y + 0.46, -0.8] });
      y += 0.5;
    }
  } else if (model === 1) {
    // drum and dome, with a small kiosk (chhatri) on each front corner of the roof
    b.cylinder(0.85, 0.85, 0.5, wall, { at: [0, y + 0.25, -0.8], segments: 12 });
    b.cylinder(0.92, 0.92, 0.08, band, { at: [0, y + 0.54, -0.8], segments: 12 });
    b.ball(0.85, wall, { at: [0, y + 0.85, -0.8], scale: [1, 0.85, 1] });
    for (const x of [-1.05, 1.05]) {
      for (const dx of [-0.13, 0.13]) b.box(0.05, 0.45, 0.05, band, { at: [x + dx, 2.95, 0.5] });
      b.cylinder(0.02, 0.24, 0.22, GOLD, { at: [x, 3.29, 0.5], segments: 6 });
    }
    y += 1.43; // the low-poly ball tops out below its radius
  } else {
    // pitched clay-tile roof over the sanctum, a hanging bell in the porch
    b.profile([[-1.95, 2.55], [0.15, 2.55], [-0.9, 3.55]], 2.7, P.terracotta);
    b.box(2.72, 0.08, 0.1, band, { at: [0, 3.5, -0.9] });
    b.box(0.02, 0.4, 0.02, P.black, { at: [0.5, 2.27, 0.9] });
    b.cylinder(0.06, 0.16, 0.22, GOLD, { at: [0.5, 1.98, 0.9] });
    y = 3.5;
  }
  b.cylinder(0.14, 0.3, 0.2, GOLD, { at: [0, y + 0.1, -0.8] });
  b.ball(0.2, GOLD, { at: [0, y + 0.35, -0.8] });
  b.box(0.04, 1.0, 0.04, P.woodDark, { at: [0, y + 0.9, -0.8] });
  b.profile([[-0.8, y + 1.05], [-0.8, y + 1.4], [-0.15, y + 1.22]], 0.03, P.orange);

  const group = b.build(meta.name);
  group.userData.light = [0, 1.6, 0.7];
  return group;
}
