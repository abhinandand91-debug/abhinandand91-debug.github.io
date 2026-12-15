import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { setNight } from './kit/core.js';
import { ASSETS } from './assets/index.js';
import { STREET } from './street.js';
import { compile, MAX_LIGHTS } from './scene.js';

// index.html?scene=<name> shows scenes/<name>.json instead of the sample street.
const query = new URLSearchParams(location.search);
const name = query.get('scene');
const shot = query.get('shot');
let layout = { title: 'Street', night: false, length: 36, items: STREET };
if (/^[a-z0-9-]+$/.test(name ?? '')) {
  // Synchronous on purpose: headless Chrome takes its screenshot at page load and would not wait for fetch.
  const request = new XMLHttpRequest();
  request.open('GET', `./scenes/${name}.json`, false);
  request.send();
  if (request.status === 200) layout = compile(JSON.parse(request.responseText));
}

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: location.search.includes('shot=') });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 300);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.48;

const hemi = new THREE.HemisphereLight();
const sun = new THREE.DirectionalLight();
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.03;
const reach = layout.length / 2 + 6;
Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 90 });
scene.add(hemi, sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(400, 400),
  new THREE.MeshStandardMaterial({ color: 0xcfa878, roughness: 1 }),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.01;
ground.receiveShadow = true;
scene.add(ground);

const lamps = [];
const content = new THREE.Group();
scene.add(content);

function place(asset, { seed = 1, at = [0, 0, 0], turn = 0, light = true } = {}) {
  const object = asset.build({ seed });
  object.position.set(...at);
  object.rotation.y = turn;
  content.add(object);
  if (light && object.userData.light && lamps.length < MAX_LIGHTS) {
    const lamp = new THREE.PointLight(0xffb45a, 0, 9, 1.6);
    lamp.position.set(...object.userData.light);
    object.add(lamp);
    lamps.push(lamp);
  }
  return object;
}

const vehicles = [];

function buildStreet() {
  for (const { asset, speed, label, ...options } of layout.items) {
    const object = place(asset, options);
    if (speed) vehicles.push({ auto: object, speed });
  }
}

function frame(position, target) {
  camera.position.set(...position);
  controls.target.set(...target);
}

// On a narrow window the camera backs away so the same width stays in view.
function fit(distance) {
  return distance * Math.max(1, 1.5 / camera.aspect);
}

function show(view) {
  content.clear();
  lamps.length = 0;
  vehicles.length = 0;
  if (view === 'street') {
    buildStreet();
    const d = fit((1.3 * layout.length) / 36);
    if (shot === 'street') frame([-layout.length * 0.36, 3.6, 8.5], [layout.length * 0.04, 1.8, -3.5]);
    else frame([10 * d + 2, 11 * d, 23 * d], [2, 1.5, -2]);
  } else {
    const asset = ASSETS.find((a) => a.meta.id === view);
    const object = place(asset, { seed: Number(seedInput.value) });
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3()).length();
    const centre = box.getCenter(new THREE.Vector3());
    const d = fit(size);
    frame([centre.x + d * 0.8, centre.y + d * 0.4, centre.z + d * 1.2], centre.toArray());
  }
  applyTime();
  for (const button of document.querySelectorAll('[data-view]')) {
    button.setAttribute('aria-pressed', button.dataset.view === view);
  }
  seedControl.hidden = view === 'street';
  current = view;
}

let night = layout.night;
let current = 'street';

function applyTime() {
  scene.background = new THREE.Color(night ? 0x1b2140 : 0xa9d8ea);
  scene.fog = new THREE.Fog(scene.background, 50, 130);
  hemi.color.set(night ? 0x5566aa : 0xdcefff);
  hemi.groundColor.set(night ? 0x221a28 : 0xb08560);
  hemi.intensity = night ? 0.7 : 1.4;
  sun.color.set(night ? 0x8899ff : 0xfff0d0);
  sun.intensity = night ? 0.35 : 2.2;
  sun.position.set(...(night ? [-10, 18, 8] : [12, 20, 14]));
  for (const lamp of lamps) lamp.intensity = night ? 12 : 0;
  setNight(night);
}

const nav = document.querySelector('#views');
for (const [id, label] of [['street', layout.title], ...ASSETS.map((a) => [a.meta.id, a.meta.name])]) {
  const button = document.createElement('button');
  button.textContent = label;
  button.dataset.view = id;
  button.onclick = () => show(id);
  nav.appendChild(button);
}

const seedControl = document.querySelector('#seed-control');
const seedInput = document.querySelector('#seed');
seedInput.oninput = () => show(current);

const nightButton = document.querySelector('#night');
nightButton.textContent = night ? 'Day' : 'Night';
nightButton.onclick = () => {
  night = !night;
  nightButton.textContent = night ? 'Day' : 'Night';
  applyTime();
};

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', () => {
  resize();
  show(current);
  if (shot) still(); // resizing wipes the canvas, and a still has no loop to redraw it
});

function still() {
  controls.update();
  renderer.render(scene, camera);
}
resize();
show('street');

const limit = layout.length / 2 - 1;
const timer = new THREE.Timer();
function animate(time) {
  timer.update(time);
  const dt = Math.min(timer.getDelta(), 0.05);
  for (const { auto, speed } of vehicles) {
    auto.position.x += speed * dt;
    if (Math.abs(auto.position.x) > limit) auto.position.x = -Math.sign(speed) * limit;
  }
  controls.update();
  renderer.render(scene, camera);
}

if (shot) {
  // One still frame for the review screenshots.
  document.querySelector('.bar').hidden = true;
  still();
} else {
  renderer.setAnimationLoop(animate);
}
