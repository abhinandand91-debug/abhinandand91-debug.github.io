// Writes one .glb per asset variation used in the street, plus layout.json, into exports/.
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { STREET } from './street.js';
import { ASSETS } from './assets/index.js';
import { compile } from './scene.js';

const log = document.querySelector('#log');

async function save(name, body) {
  const response = await fetch(`/export/${name}`, { method: 'POST', body });
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  log.textContent += `\n${name}`;
}

// export.html?asset=cow&seed=3 exports just that one.
async function exportOne(id, seed) {
  const asset = ASSETS.find((a) => a.meta.id === id);
  const glb = await new GLTFExporter().parseAsync(asset.build({ seed }), { binary: true });
  await save(`${id}-${seed}.glb`, glb);
}

// export.html?scene=<name> writes into exports/<name>/.
async function exportStreet(source = STREET, folder = '') {
  const done = new Map();
  const items = [];
  for (const { asset, at, seed, turn } of source) {
    const file = `${asset.meta.id}-${seed}`;
    if (!done.has(file)) {
      const object = asset.build({ seed });
      const glb = await new GLTFExporter().parseAsync(object, { binary: true });
      await save(`${folder}${file}.glb`, glb);
      done.set(file, object.userData.light ?? []);
    }
    const [x, y, z] = at;
    items.push({ file, x, y, z, turn, light: done.get(file) });
  }
  await save(`${folder}layout.json`, JSON.stringify({ items }, null, 2));
  log.textContent += `\nDone: ${done.size} models, ${items.length} placements`;
}

const query = new URLSearchParams(location.search);
try {
  if (query.has('asset')) await exportOne(query.get('asset'), Number(query.get('seed') ?? 1));
  else if (query.has('scene')) {
    const name = query.get('scene');
    const spec = await (await fetch(`./scenes/${name}.json`)).json();
    await exportStreet(compile(spec).items, `${name}/`);
  } else await exportStreet();
} catch (error) {
  log.textContent += `\nFailed: ${error.message}`;
}
