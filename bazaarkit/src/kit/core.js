import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const PALETTE = {
  asphalt: 0x4a4a55, paint: 0xf4ead2, kerb: 0xd9a441, kerbDark: 0x33333b,
  paving: 0xc9a58a, pavingAlt: 0xbd9478,
  wood: 0x9a5b34, woodDark: 0x6b3b24,
  steel: 0xb9c2c9, iron: 0x3d4a52, black: 0x26262b, white: 0xf7f2e7,
  red: 0xd1453b, orange: 0xe9822f, yellow: 0xf3bd2f, green: 0x3d8b5a,
  teal: 0x2f9c99, blue: 0x3f6fb5, pink: 0xd9648c, purple: 0x7a5ca8,
  cream: 0xf1dcae, terracotta: 0xc4674a, jute: 0xc2a15f,
  glass: 0x8fc3d6, interior: 0x5a3a30,
};

// Shared by every asset, so a night switch only has to touch these two.
export const MATERIALS = {
  solid: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85 }),
  glow: new THREE.MeshStandardMaterial({
    vertexColors: true, flatShading: true, roughness: 0.6,
    emissive: 0x000000, emissiveIntensity: 1.1,
  }),
};

// Names survive glTF export, so an engine can find the glow material.
for (const [name, material] of Object.entries(MATERIALS)) material.name = name;

export function setNight(isNight) {
  // Black by day, not zero intensity: the glTF export keeps the emissive colour either way.
  MATERIALS.glow.emissive.set(isNight ? 0xffb347 : 0x000000);
}

export function seeded(seed) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.pick = (list) => list[Math.floor(next() * list.length)];
  return next;
}

// Collects coloured primitives and merges them into one mesh per material.
// Convention: origin on the ground at the footprint centre, front faces +Z, units are metres.
export class Builder {
  constructor() {
    this.parts = { solid: [], glow: [] };
    this.extras = [];
    this.boxes = []; // one per primitive, for the floating-part check
  }

  add(geometry, color, { at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], glow = false } = {}) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute('uv');
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(...at),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
      new THREE.Vector3(...scale),
    ));
    // Face normals, because glTF has no flat-shading flag.
    g.computeVertexNormals();
    const c = new THREE.Color(color);
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) c.toArray(colors, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeBoundingBox();
    this.boxes.push(g.boundingBox.clone());
    this.parts[glow ? 'glow' : 'solid'].push(g);
    return this;
  }

  box(w, h, d, color, opts) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, opts);
  }

  cylinder(rTop, rBottom, h, color, { segments = 8, ...opts } = {}) {
    return this.add(new THREE.CylinderGeometry(rTop, rBottom, h, segments), color, opts);
  }

  ball(r, color, opts) {
    return this.add(new THREE.IcosahedronGeometry(r, 0), color, opts);
  }

  // A square bar between two points: wires, branches, handlebars.
  beam(from, to, thickness, color, opts = {}) {
    const a = new THREE.Vector3(...from);
    const dir = new THREE.Vector3(...to).sub(a);
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const e = new THREE.Euler().setFromQuaternion(turn);
    const mid = a.addScaledVector(dir, 0.5);
    return this.box(thickness, dir.length(), thickness, color, { ...opts, at: mid.toArray(), rot: [e.x, e.y, e.z] });
  }

  // A wheel whose axle runs along X.
  wheel(at, radius, width, { tyre = PALETTE.black, hub = PALETTE.steel, segments = 10 } = {}) {
    const rot = [0, 0, Math.PI / 2];
    this.cylinder(radius, radius, width, tyre, { at, rot, segments });
    return this.cylinder(radius * 0.4, radius * 0.4, width + 0.02, hub, { at, rot });
  }

  // A side profile given as [z, y] points, extruded across the X axis and centred.
  profile(points, width, color, opts = {}) {
    const shape = new THREE.Shape(points.map(([z, y]) => new THREE.Vector2(z, y)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);
    g.translate(width / 2, 0, 0);
    return this.add(g, color, opts);
  }

  // Sloped striped cloth running from the back edge (high) to the front edge (low).
  awning(width, depth, drop, colorA, colorB, { at = [0, 0, 0], stripes = 8 } = {}) {
    const [x, y, z] = at;
    const slope = Math.atan2(drop, depth);
    const stripe = width / stripes;
    for (let i = 0; i < stripes; i++) {
      const color = i % 2 ? colorB : colorA;
      const sx = x - width / 2 + stripe * (i + 0.5);
      this.box(stripe, 0.05, Math.hypot(depth, drop), color, { at: [sx, y - drop / 2, z + depth / 2], rot: [slope, 0, 0] });
      this.box(stripe * 0.92, 0.16, 0.04, color, { at: [sx, y - drop - 0.08, z + depth] });
    }
    return this;
  }

  // Painted at run time on a canvas, so there is still no image file to download.
  // Outside a browser (the check script) it falls back to a plain board.
  sign(text, w, h, bg, fg, { at = [0, 0, 0], rot = [0, 0, 0] } = {}) {
    const material = new THREE.MeshStandardMaterial({ name: 'sign', color: bg, roughness: 0.8 });
    if (typeof document !== 'undefined') {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = Math.round((512 * h) / w);
      const ctx = canvas.getContext('2d');
      const css = (n) => `#${n.toString(16).padStart(6, '0')}`;
      ctx.fillStyle = css(bg);
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = ctx.fillStyle = css(fg);
      ctx.lineWidth = 10;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
      ctx.font = `bold ${Math.round(canvas.height * 0.52)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 56);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      material.color.set(0xffffff);
      material.map = map;
    }
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(...at);
    mesh.rotation.set(...rot);
    this.extras.push(mesh);
    this.boxes.push(new THREE.Box3().setFromObject(mesh));
    return this;
  }

  build(name) {
    const group = new THREE.Group();
    group.name = name;
    for (const [key, list] of Object.entries(this.parts)) {
      if (!list.length) continue;
      const mesh = new THREE.Mesh(mergeGeometries(list), MATERIALS[key]);
      mesh.castShadow = key === 'solid';
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    if (this.extras.length) group.add(...this.extras);
    group.parts = this.boxes; // a plain property, so it is not exported
    return group;
  }
}
