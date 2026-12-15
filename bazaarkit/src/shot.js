// Review sheet. shot.html?asset=cow&seed=1 shows six views (3 x 2); add &mode=seeds for four variations (2 x 2).
import * as THREE from 'three';
import { setNight } from './kit/core.js';
import { ASSETS } from './assets/index.js';

const query = new URLSearchParams(location.search);
const asset = ASSETS.find((a) => a.meta.id === query.get('asset'));
const seed = Number(query.get('seed') ?? 1);

const seeds = query.get('mode') === 'seeds';
const columns = seeds ? 2 : 3;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(columns * 600, 900);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setScissorTest(true);
document.body.appendChild(renderer.domElement);

function label(text, column, row) {
  const span = document.createElement('span');
  span.textContent = text;
  span.style.left = `${column * 600 + 8}px`;
  span.style.top = `${row * 450 + 8}px`;
  document.body.appendChild(span);
}

// A 1.7 m figure, so scale can be judged.
function person(x, z) {
  const material = new THREE.MeshStandardMaterial({ color: 0x777788 });
  const figure = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.4, 8), material);
  body.position.y = 0.7;
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), material);
  head.position.y = 1.53;
  figure.add(body, head);
  figure.position.set(x, 0, z);
  return figure;
}

function view(column, row, { direction, night = false, variation = seed, text }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(night ? 0x1b2140 : 0xa9d8ea);
  const object = asset.build({ seed: variation });
  const box = new THREE.Box3().setFromObject(object);
  // To the right of the object as this camera sees it, so it never stands in front.
  const size = box.getSize(new THREE.Vector3());
  const middle = box.getCenter(new THREE.Vector3());
  const right = new THREE.Vector3(direction[2], 0, -direction[0]).normalize();
  const gap = (Math.abs(right.x) * size.x + Math.abs(right.z) * size.z) / 2 + 0.6;
  const figure = person(middle.x + right.x * gap, middle.z + right.z * gap);
  scene.add(object, figure);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0xcfa878 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  ground.receiveShadow = true;
  const hemi = new THREE.HemisphereLight(night ? 0x5566aa : 0xdcefff, night ? 0x221a28 : 0xb08560, night ? 0.7 : 1.4);
  const sun = new THREE.DirectionalLight(night ? 0x8899ff : 0xfff0d0, night ? 0.35 : 2.2);
  sun.position.set(8, 14, 10);
  sun.castShadow = true;
  scene.add(ground, hemi, sun);
  if (night && object.userData.light) {
    const lamp = new THREE.PointLight(0xffb45a, 12, 9, 1.6);
    lamp.position.set(...object.userData.light);
    scene.add(lamp);
  }
  setNight(night);

  box.expandByObject(figure);
  const centre = box.getCenter(new THREE.Vector3());
  const radius = box.getSize(new THREE.Vector3()).length() / 2;
  const camera = new THREE.PerspectiveCamera(30, 600 / 450, 0.1, 300);
  camera.position.copy(centre).addScaledVector(new THREE.Vector3(...direction).normalize(), radius * 4);
  camera.lookAt(centre);

  const y = (1 - row) * 450;
  renderer.setViewport(column * 600, y, 600, 450);
  renderer.setScissor(column * 600, y, 600, 450);
  renderer.render(scene, camera);
  label(text, column, row);
}

if (!asset) {
  document.body.textContent = `No asset with id "${query.get('asset')}"`;
} else if (seeds) {
  [1, 2, 3, 4].forEach((n, i) => view(i % 2, Math.floor(i / 2), { direction: [0.8, 0.6, 1.2], variation: n, text: `seed ${n}` }));
} else {
  view(0, 0, { direction: [0, 0.15, 1], text: `${asset.meta.name}: front (+Z)` });
  view(1, 0, { direction: [0.8, 0.6, 1.2], text: 'three-quarter' });
  view(2, 0, { direction: [-0.8, 0.6, 1.2], night: true, text: 'night' });
  view(0, 1, { direction: [1, 0.15, 0], text: 'right side (+X)' });
  view(1, 1, { direction: [0, 0.15, -1], text: 'back' });
  view(2, 1, { direction: [-0.8, 0.6, -1.2], text: 'rear three-quarter' });
}
