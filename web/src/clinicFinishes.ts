import * as T from 'three';

// Several pieces of joinery were exported without UVs, including pieces
// already assigned the scanned oak normal, colour and roughness maps.
function projectFinish(mesh: T.Mesh, metresPerTile: number) {
  const geometry = mesh.geometry;
  if (geometry.hasAttribute('uv')) return;
  const {position, normal} = geometry.attributes;
  if (!position || !normal) return;
  const uv = new T.BufferAttribute(new Float32Array(position.count * 2), 2);
  const point = new T.Vector3();
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).add(mesh.position);
    const x = Math.abs(normal.getX(i));
    const y = Math.abs(normal.getY(i));
    const z = Math.abs(normal.getZ(i));
    const u = x > Math.max(y, z) ? point.z : point.x;
    const v = y > Math.max(x, z) ? point.z : point.y;
    uv.setXY(i, u / metresPerTile, v / metresPerTile);
  }
  geometry.setAttribute('uv', uv);
}

type Finish = 'paint' | 'linen' | 'steel';

function finishMap(kind: Finish) {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 73;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let y = 0; y < size; y++) {
    const brush = random();
    for (let x = 0; x < size; x++) {
      const fibre = (x % 4 < 2) === (y % 4 < 2);
      const grain = random();
      const value = kind === 'steel' ? 214 + brush * 31 + grain * 10
        : kind === 'linen' ? 194 + (fibre ? 32 : 0) + grain * 29
        : 239 + grain * 16;
      const index = 4 * (y * size + x);
      pixels.fill(value, index, index + 3);
      pixels[index + 3] = 255;
    }
  }
  const texture = new T.DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// The scan spans 1.72 m. Keep its grain, normal map and specular response,
// adding three aligned 57 cm tile joints without a new render pass.
function jointedTerrazzo(original: T.Texture) {
  const image = original.image as ImageBitmap;
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d')!;
  context.drawImage(image, 0, 0);
  context.scale(canvas.width / 1024, canvas.height / 1024);
  for (let i = 0; i < 3; i++) {
    const offset = Math.round(i * 1024 / 3);
    context.fillStyle = 'rgba(39,39,31,.34)';
    context.fillRect(offset, 0, 1.5, 1024);
    context.fillRect(0, offset, 1024, 1.5);
    context.fillStyle = 'rgba(255,253,229,.19)';
    context.fillRect(offset + 2, 0, 1, 1024);
    context.fillRect(0, offset + 2, 1024, 1);
  }
  const map = new T.CanvasTexture(canvas);
  map.flipY = original.flipY;
  map.colorSpace = original.colorSpace;
  map.wrapS = original.wrapS;
  map.wrapT = original.wrapT;
  map.anisotropy = original.anisotropy;
  return map;
}

// Pack printed surfaces together so all the books of each colour still batch.
function printAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 1024, 1024);
  const titles = ['Anatomy', 'Physiology', 'Medicine', 'Pathology', 'Nursing', 'Diagnostics', 'Clinical Notes', 'Research'];
  for (const [i, title] of titles.entries()) {
    ctx.save();
    ctx.translate(128 * i, 0);
    ctx.fillStyle = '#47423a';
    ctx.font = 'bold 30px Georgia';
    ctx.translate(77, 117);
    ctx.rotate(Math.PI / 2);
    ctx.fillText(title, 0, 0, 270);
    ctx.restore();
    const x = 256 * (i % 4);
    const y = 512 + Math.floor(i / 4) * 256;
    ctx.fillStyle = '#404840';
    ctx.font = '600 24px Arial';
    ctx.fillText(title, x + 19, y + 50);
    ctx.fillRect(x + 20, y + 59, 211, 2);
    ctx.font = '18px Arial';
    ctx.fillText('Records   /   20' + (17 + i), x + 20, y + 88);
    ctx.fillText('LAB    •    ' + (302 + i), x + 19, y + 205);
    for (let bar = 0; bar < 44; bar++) {
      ctx.fillRect(x + 20 + bar * 4, y + 215, 1 + ((bar * 13 + i) % 3), 20);
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

function printCoordinates(mesh: T.Mesh, index: number) {
  const geometry = mesh.geometry;
  geometry.computeBoundingBox();
  const {min, max} = geometry.boundingBox!;
  const position = geometry.attributes.position;
  const uv = new T.BufferAttribute(new Float32Array(position.count * 2), 2);
  const book = mesh.name.startsWith('Volume');
  const label = mesh.name.startsWith('Label');
  const left = book ? 128 * index : 256 * (index % 4);
  const top = book ? 0 : 512 + Math.floor(index / 4) * 256 + (label ? 128 : 0);
  for (let i = 0; i < position.count; i++) {
    const x = (max.x - position.getX(i)) / (max.x - min.x);
    const y = (max.y - position.getY(i)) / (max.y - min.y);
    uv.setXY(i, (left + 4 + x * (book ? 120 : 248)) / 1024,
      1 - (top + 4 + y * (book ? 504 : 120)) / 1024);
  }
  geometry.setAttribute('uv', uv);
}

export function refineFinishes(root: T.Object3D): void {
  const maps = new Map<Finish, T.DataTexture>();
  const finishes = new Map<string, T.MeshStandardMaterial>();
  const atlas = printAtlas();
  let tile: T.Texture | undefined;
  let printIndex = 0;
  root.traverse(mesh => {
    if (!(mesh instanceof T.Mesh) || !(mesh.material instanceof T.MeshStandardMaterial)) return;
    const material = mesh.material;
    if (material.name === 'Scanned terrazzo tile' && material.map) {
      tile ??= jointedTerrazzo(material.map);
      material.map = tile;
      material.roughness = .96;
      return;
    }
    if (material.name === 'Scanned painted plaster') {
      material.normalScale.setScalar(.15);
      material.roughness = .98;
      return;
    }
    if (/^(Volume|Index_card|Label)[0-9_]*$/.test(mesh.name)) {
      printCoordinates(mesh, printIndex++ % 8);
      const key = 'print' + material.id;
      let printed = finishes.get(key);
      if (!printed) {
        printed = material.clone();
        printed.map = atlas;
        printed.roughness = .76;
        finishes.set(key, printed);
      }
      mesh.material = printed;
      return;
    }
    if (material.name === 'Scanned oak veneer') {
      projectFinish(mesh, 1.6);
      return;
    }
    if (material.map) return;
    let kind: Finish;
    if (/^(Drawer|Cupboard|Cabinet_door|Cabinet_carcass|Solid_surface|Upstand|Wall_base)/.test(mesh.name)) {
      kind = 'paint';
    } else if (/^(Pull|Bracket|Stand|Step_leg)/.test(mesh.name) || material.name === 'Brushed steel' || material.name === 'Anodised aluminium') {
      kind = 'steel';
    } else if (material.name === 'Material_25' || mesh.name.startsWith('Archive_box')) {
      kind = 'linen';
    } else {
      return;
    }
    projectFinish(mesh, kind === 'linen' ? .19 : .48);
    // The same GLB material also colours books, labels, artwork and ceiling
    // panels. Keep the changes local to the intended fixtures.
    const key = kind + material.id;
    let finish = finishes.get(key);
    if (!finish) {
      finish = material.clone();
      if (!maps.has(kind)) maps.set(kind, finishMap(kind));
      finish.map = maps.get(kind)!;
      finish.roughness = kind === 'steel' ? .34 : kind === 'paint' ? .43 : .88;
      finishes.set(key, finish);
    }
    mesh.material = finish;
  });
}
