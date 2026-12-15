import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'veg-cart', name: 'Vegetable cart', footprint: [2.4, 1.8], maxTriangles: 2400 };

// Three models by seed: 1 vegetables under a parasol, 2 fruit cart with bananas hanging from a frame and a hand scale,
// 3 vegetables under a plastic tarp on four poles.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);
  const shade = [P.blue, P.red, P.green, P.purple][seed % 4];
  const model = (seed - 1) % 3;

  for (const z of [-0.55, 0.55]) {
    b.cylinder(0.36, 0.36, 0.07, P.black, { at: [-0.45, 0.36, z], rot: [Math.PI / 2, 0, 0], segments: 12 });
    b.cylinder(0.1, 0.1, 0.1, P.steel, { at: [-0.45, 0.36, z], rot: [Math.PI / 2, 0, 0] });
  }
  for (const z of [-0.4, 0.4]) {
    b.box(0.08, 0.7, 0.08, P.woodDark, { at: [0.75, 0.35, z] });
    b.beam([0.85, 0.74, z], [1.18, 0.9, z], 0.06, P.woodDark);
  }
  b.box(1.9, 0.1, 1.0, P.wood, { at: [0, 0.75, 0] });
  for (const z of [-0.5, 0.5]) b.box(1.9, 0.14, 0.05, P.woodDark, { at: [0, 0.85, z] });

  const crops = model === 1
    ? [[P.orange, 0.1], [P.red, 0.1], [0x9bc53d, 0.1], [P.yellow, 0.11], [P.purple, 0.07]]
    : [[P.red, 0.09], [P.green, 0.1], [P.orange, 0.08], [P.purple, 0.09], [P.cream, 0.11], [P.yellow, 0.08]];
  for (let i = 0; i < 4; i++) {
    const [color, r] = crops[(i + seed) % crops.length];
    const x = -0.68 + i * 0.45;
    for (const [dx, dy, dz] of [[-0.1, 0, -0.2], [0.1, 0, -0.2], [-0.1, 0, 0], [0.1, 0, 0], [-0.1, 0, 0.2], [0.1, 0, 0.2], [0, 0.12, -0.1], [0, 0.12, 0.1]]) {
      b.ball(r, color, { at: [x + dx, 0.86 + dy, dz], rot: [rnd() * 3, rnd() * 3, 0] });
    }
  }

  if (model === 0) {
    b.box(0.05, 1.5, 0.05, P.iron, { at: [-0.2, 1.55, -0.42] });
    b.cylinder(0.02, 0.85, 0.35, shade, { at: [-0.2, 2.4, -0.1], segments: 8 });
    b.ball(0.05, P.yellow, { at: [-0.2, 2.6, -0.1] });
  } else if (model === 1) {
    for (const x of [-0.9, 0.5]) b.box(0.05, 1.1, 0.05, P.woodDark, { at: [x, 1.35, -0.45] });
    b.box(1.45, 0.05, 0.05, P.woodDark, { at: [-0.2, 1.92, -0.45] });
    for (const x of [-0.7, -0.35, 0, 0.3]) {
      b.box(0.02, 0.2, 0.02, P.jute, { at: [x, 1.8, -0.45] }); // string from the bar
      b.cylinder(0.14, 0.06, 0.34, P.yellow, { at: [x, 1.53, -0.45], segments: 6 }); // banana bunch
    }
    b.beam([0.5, 1.7, -0.45], [0.5, 1.45, -0.45], 0.015, P.black); // hand scale
    for (const dx of [-0.12, 0.12]) b.cylinder(0.08, 0.05, 0.03, P.steel, { at: [0.5 + dx, 1.42, -0.45] });
    b.box(0.3, 0.02, 0.02, P.black, { at: [0.5, 1.46, -0.45] });
  } else {
    for (const x of [-0.9, 0.9]) for (const z of [-0.47, 0.47]) b.box(0.05, 1.45, 0.05, P.woodDark, { at: [x, 1.52, z] });
    b.box(2.1, 0.03, 1.15, shade, { at: [0, 2.26, 0], rot: [0.08, 0, 0] });
    b.box(2.1, 0.18, 0.03, shade, { at: [0, 2.15, 0.56] });
  }
  return b.build(meta.name);
}
