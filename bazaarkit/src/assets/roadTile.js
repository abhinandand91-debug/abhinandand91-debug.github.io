import { Builder, PALETTE as P, seeded } from '../kit/core.js';

export const meta = { id: 'road-tile', name: 'Road tile', footprint: [4, 8], maxTriangles: 700 };

// 4 m long along X: a 5 m road with a 1.5 m pavement on each side. Tiles snap every 4 m.
export function build({ seed = 1 } = {}) {
  const b = new Builder();
  const rnd = seeded(seed);

  b.box(4, 0.1, 5, P.asphalt, { at: [0, 0.05, 0] });
  for (const x of [-1, 1]) b.box(0.9, 0.01, 0.12, P.paint, { at: [x, 0.105, 0] });

  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = -1.75 + i * 0.5;
      b.box(0.5, 0.24, 0.18, i % 2 ? P.kerb : P.kerbDark, { at: [x, 0.12, side * 2.59] });
      for (let j = 0; j < 2; j++) {
        const color = rnd() < 0.5 ? P.paving : P.pavingAlt;
        b.box(0.49, 0.2, 0.65, color, { at: [x, 0.1, side * (3.01 + j * 0.66)] });
      }
    }
  }
  return b.build(meta.name);
}
