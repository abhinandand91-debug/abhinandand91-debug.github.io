// Turns a scene file (scenes/<name>.json) into placed assets. Used by the browser and by Node.
import * as THREE from 'three';
import { ASSETS } from './assets/index.js';

// Where a prop can stand: z of its centre, ground height, and the way it faces by default (degrees).
export const LANES = {
  behind: { z: -9, y: 0, turn: 0 },
  'north-pavement': { z: -3.3, y: 0.2, turn: 0 },
  'north-lane': { z: -1.25, y: 0.1, turn: 90 }, // India drives on the left
  'south-lane': { z: 1.25, y: 0.1, turn: -90 },
  'south-pavement': { z: 3.3, y: 0.2, turn: 180 },
  yard: { z: 5.8, y: 0, turn: 180 },
};
const SPEED = { 'north-lane': 2, 'south-lane': -2 };
const TOUCH = 0.03;
export const MAX_LIGHTS = 24;

const find = (id) => ASSETS.find((a) => a.meta.id === id);

export function compile(spec) {
  const problems = [];
  const length = spec.length ?? 36;
  if (length % 4 || length < 20 || length > 60) problems.push(`length must be 20 to 60 in steps of 4, got ${length}`);
  const items = [];
  const road = find('road-tile');
  for (let i = 0; i < Math.floor(length / 4); i++) {
    items.push({ asset: road, at: [-length / 2 + 2 + i * 4, 0, 0], seed: i + 1, turn: 0, speed: 0, label: 'road' });
  }

  const add = (entry, label, at, turn, speed = 0) => {
    items.push({ asset: find(entry.asset), at, seed: entry.seed ?? 1, turn: THREE.MathUtils.degToRad(turn), speed, label });
  };
  const known = (entry, label) => {
    if (find(entry.asset)) return true;
    problems.push(`${label}: no asset "${entry.asset}"`);
    return false;
  };

  // Rows are packed west to east and centred. Shallow things stand just behind the pavement.
  for (const [row, side] of [['north', -1], ['south', 1]]) {
    const entries = (spec[row] ?? []).filter((e, i) => e.gap !== undefined || known(e, `${row}[${i}]`));
    const widths = entries.map((e) => e.gap ?? find(e.asset).meta.footprint[0]);
    const total = widths.reduce((sum, w) => sum + w, 0);
    if (total > length + 0.01) problems.push(`${row} row is ${total.toFixed(1)} m, longer than the ${length} m road`);
    let x = -total / 2;
    entries.forEach((entry, i) => {
      if (entry.gap === undefined) {
        const depth = find(entry.asset).meta.footprint[1];
        const z = side * (depth >= 3.4 ? 5.7 : 4.05 + depth / 2);
        add(entry, `${row}[${i}] ${entry.asset}`, [x + widths[i] / 2, 0, z], row === 'north' ? 0 : 180);
        const previous = entries[i - 1];
        if (previous && previous.asset === entry.asset && (previous.seed ?? 1) === (entry.seed ?? 1)) {
          problems.push(`${row}[${i}]: identical to its neighbour, change the seed`);
        }
      }
      x += widths[i];
    });
  }

  (spec.props ?? []).forEach((entry, i) => {
    const label = `props[${i}] ${entry.asset}`;
    const lane = LANES[entry.lane];
    if (!lane) return problems.push(`${label}: lane must be one of ${Object.keys(LANES).join(', ')}`);
    if (!known(entry, label)) return;
    if (typeof entry.x !== 'number') return problems.push(`${label}: x is missing`);
    add(entry, label, [entry.x, lane.y, lane.z + (entry.dz ?? 0)], entry.turn ?? lane.turn, entry.moving ? SPEED[entry.lane] ?? 0 : 0);
  });

  return { title: spec.title ?? 'Scene', night: spec.time === 'night', length, items, problems };
}

const surface = (z) => (Math.abs(z) <= 2.5 ? 'road' : Math.abs(z) < 4 ? 'pavement' : 'ground');

// Overlaps, things off the road, and bases that straddle a step.
export function check({ length, items }) {
  const problems = [];
  const warnings = [];
  let triangles = 0;
  let lights = 0;

  const placed = items.map((item) => {
    const object = item.asset.build({ seed: item.seed });
    if (object.userData.light) lights++;
    object.traverse((o) => {
      if (o.isMesh) triangles += (o.geometry.index ?? o.geometry.attributes.position).count / 3;
    });
    const matrix = new THREE.Matrix4().makeRotationY(item.turn).setPosition(...item.at);
    const parts = object.parts.map((box) => box.clone().applyMatrix4(matrix));
    const bounds = parts.reduce((all, box) => all.union(box), new THREE.Box3());
    // The kerb stones overlap the road edge by design.
    const feet = object.parts.map((box, i) => (box.min.y <= 0.05 ? parts[i] : null)).filter(Boolean);
    return { ...item, parts, bounds, feet };
  }).filter((p) => p.label !== 'road');

  const shrink = (box) => box.clone().expandByScalar(-TOUCH / 2);
  placed.forEach((a, i) => {
    if (a.bounds.min.x < -length / 2 - 2 || a.bounds.max.x > length / 2 + 2) {
      if (a.asset.meta.id !== 'electric-pole') problems.push(`${a.label}: reaches past the end of the road`);
    }
    const under = new Set(a.feet.flatMap((box) => [surface(box.min.z + 0.1), surface(box.max.z - 0.1)]));
    if (under.has('road') && under.has('pavement')) problems.push(`${a.label}: its base straddles the kerb`);
    else if (under.has('pavement') && under.has('ground')) warnings.push(`${a.label}: its base straddles the pavement's outer edge`);

    for (const b of placed.slice(i + 1)) {
      // Pole wires are meant to meet the next pole's wires.
      if (a.asset === b.asset && a.asset.meta.id === 'electric-pole') continue;
      if (!a.bounds.intersectsBox(b.bounds)) continue;
      const first = a.parts.map(shrink);
      const hit = b.parts.map(shrink).find((q) => first.some((p) => p.intersectsBox(q)));
      if (hit) {
        const where = hit.getCenter(new THREE.Vector3());
        problems.push(`${a.label} overlaps ${b.label} near x=${where.x.toFixed(1)}, z=${where.z.toFixed(1)}`);
      }
    }
  });

  if (lights > MAX_LIGHTS) warnings.push(`${lights} night lights; the browser demo uses only the first ${MAX_LIGHTS}`);
  return { problems, warnings, triangles, count: placed.length, kinds: new Set(placed.map((p) => p.asset.meta.id)).size, lights };
}
