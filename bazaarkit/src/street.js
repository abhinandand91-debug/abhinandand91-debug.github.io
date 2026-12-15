// The sample street as data, shared by the browser demo and the engine export.
import {
  chaiStall, kiranaShop, sweetShop, house, temple, vegCart, paniPuriCart, autoRickshaw,
  scooter, cow, peepalTree, streetLamp, electricPole, handPump, roadTile,
} from './assets/index.js';

const item = (asset, at, { seed = 1, turn = 0, speed = 0 } = {}) => ({ asset, at, seed, turn, speed });
const back = -5.7;
const quarter = Math.PI / 2;

export const STREET = [
  ...Array.from({ length: 9 }, (_, i) => item(roadTile, [-16 + i * 4, 0, 0], { seed: i + 1 })),

  // north side, west to east
  item(house, [-16, 0, back], { seed: 1 }),
  item(kiranaShop, [-12, 0, back], { seed: 4 }),
  item(kiranaShop, [-8, 0, back], { seed: 1 }),
  item(chaiStall, [-4.4, 0.2, -4.2], { seed: 2 }),
  item(peepalTree, [-4, 0, -7.4], { seed: 3 }),
  item(sweetShop, [0, 0, back], { seed: 3 }),
  item(house, [4, 0, back], { seed: 4 }),
  item(temple, [8.2, 0, -5.9], { seed: 1 }),
  item(kiranaShop, [12.2, 0, back], { seed: 7 }),
  item(house, [16.2, 0, back], { seed: 9 }),

  // street life
  item(vegCart, [-10, 0.1, -1.9], { seed: 2 }),
  item(paniPuriCart, [5, 0.2, -3.3], { seed: 1 }),
  item(scooter, [-13.4, 0.2, -3.1], { seed: 3, turn: 0.5 }),
  item(scooter, [13.4, 0.2, -3.1], { seed: 6, turn: -0.4 }),
  item(scooter, [-3.2, 0.2, 3.2], { seed: 2, turn: quarter }),
  item(cow, [-12.5, 0.2, 3.2], { seed: 1, turn: quarter }),
  item(cow, [10.5, 0.1, 1.7], { seed: 4, turn: -1.9 }),
  item(handPump, [1.8, 0.2, 3.25], { turn: Math.PI }),

  ...[-8, 8].map((x) => item(streetLamp, [x, 0.2, -2.9])),
  ...[-16, 0, 16].map((x) => item(streetLamp, [x, 0.2, 3.1], { turn: Math.PI })),
  ...[-12, -4, 4, 12].map((x) => item(electricPole, [x, 0, -8.6], { seed: x + 20 })),

  // India drives on the left.
  ...[[1, -7, -1.2, 1], [3, 5, 1.2, -1], [8, 14, -1.2, 1]].map(([seed, x, z, dir]) =>
    item(autoRickshaw, [x, 0.1, z], { seed, turn: dir * quarter, speed: dir * 2 })),
];
