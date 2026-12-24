import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// This single atlas covers the full keyboard. Only the top face of each
// keycap samples a legend, so side walls stay dark at grazing angles.
function keyBed() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#292f32';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rows = [
    ['Esc', ...'1234567890-=', 'Back'],
    ['Tab', ...'QWERTYUIOP[]', '\\'],
    ['Caps', ...'ASDFGHJKL;', 'Enter'],
    ['Shift', ...'ZXCVBNM,./', 'Shift'],
    ['Ctrl', 'Fn', 'Alt', '', 'Alt', 'Ctrl', '←', '↑', '↓', '→'],
  ];
  const keys: T.BufferGeometry[] = [];
  rows.forEach((row, r) => {
    const widths = row.map(label => label === '' ? 6 : label.length > 1 && r !== 4 ? 1.8 : 1);
    const pitch = .436 / widths.reduce((sum, size) => sum + size, 0);
    let left = -.218;
    row.forEach((label, i) => {
      const width = widths[i] * pitch;
      const x = left + width / 2;
      const z = (r - 2) * .029;
      const px = (x / .45 + .5) * canvas.width;
      const py = (z / .16 + .5) * canvas.height;
      ctx.fillStyle = r === 4 || label.length > 1 ? '#343d41' : '#434c50';
      ctx.fillRect(px - width * 1100, py - 32, width * 2200, 64);
      ctx.font = label.length > 1 ? '500 17px Arial' : '500 24px Arial';
      ctx.fillStyle = '#edf0ed';
      ctx.fillText(label, px, py, width * 1850);
      const key = new T.BoxGeometry(width - .003, .006, .026).translate(x, .003, z);
      const { position, normal, uv } = key.attributes;
      for (let v = 0; v < position.count; v++) {
        if (normal.getY(v) > .9) uv.setXY(v, .5 + position.getX(v) / .45, .5 - position.getZ(v) / .16);
        else uv.setXY(v, 0, 0);
      }
      keys.push(key);
      left += width;
    });
  });
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const geometry = mergeGeometries(keys);
  keys.forEach(key => key.dispose());
  return new T.Mesh(geometry, new T.MeshStandardMaterial({map, roughness: .68}));
}

function ceramicMug() {
  const profile = [
    [0, 0], [.032, 0], [.037, .003], [.041, .011], [.045, .098],
    [.044, .101], [.041, .102], [.039, .10], [.035, .016], [.032, .011], [0, .011],
  ].map(([radius, height]) => new T.Vector2(radius, height));
  const body = new T.LatheGeometry(profile, 40);
  const curve = new T.CubicBezierCurve3(
    new T.Vector3(.041, .081, 0), new T.Vector3(.089, .092, 0),
    new T.Vector3(.085, .026, 0), new T.Vector3(.039, .023, 0),
  );
  const handle = new T.TubeGeometry(curve, 16, .006, 8);
  const geometry = mergeGeometries([body, handle]);
  body.dispose();
  handle.dispose();
  return geometry;
}

export function refineFurniture(root: T.Object3D): void {
  const keyboard = keyBed();
  const handles = new Map<number, T.TubeGeometry>();
  const panels = new Map<T.BufferGeometry, RoundedBoxGeometry>();
  root.traverse(mesh => {
    if (!(mesh instanceof T.Mesh) || !(mesh.material instanceof T.MeshStandardMaterial)) return;
    if (mesh.name === 'Keyboard' || mesh.name === 'Keyboard001') {
      const keys = keyboard.clone();
      keys.position.y = .0125;
      keys.scale.z = -1; // Undo the source group’s Z reflection for readable legends.
      if (mesh.name === 'Keyboard') keys.rotation.y = Math.PI;
      keys.castShadow = keys.receiveShadow = true;
      mesh.add(keys);
    } else if (mesh.name === 'Water_glass') {
      mesh.geometry = ceramicMug();
      mesh.position.y = .797;
      mesh.rotation.y = -.48;
      mesh.material = new T.MeshStandardMaterial({color: 0xd5dfd9, roughness: .23});
    } else if (/^Pull\d*$/.test(mesh.name)) {
      // Return both ends to the drawer face, leaving a real finger gap.
      mesh.geometry.computeBoundingBox();
      const half = mesh.geometry.boundingBox!.max.x - .008;
      if (!handles.has(half)) {
        const path = new T.CatmullRomCurve3([
          new T.Vector3(-half, 0, .018), new T.Vector3(-half, 0, -.009),
          new T.Vector3(-half + .01, 0, -.016), new T.Vector3(half - .01, 0, -.016),
          new T.Vector3(half, 0, -.009), new T.Vector3(half, 0, .018),
        ]);
        handles.set(half, new T.TubeGeometry(path, 16, .006, 8));
      }
      mesh.geometry = handles.get(half)!;
    } else if (mesh.material.name === 'Material_10' && !mesh.material.map) {
      const original: T.BufferGeometry = mesh.geometry;
      if (!panels.has(original)) {
        original.computeBoundingBox();
        const size = original.boundingBox!.getSize(new T.Vector3());
        panels.set(original, new RoundedBoxGeometry(size.x, size.y, size.z, 1, .003));
      }
      mesh.geometry = panels.get(original)!;
      mesh.geometry.clearGroups();
    }
  });
  // Remove only the blank caps on the two refurbished keyboards. Their
  // positions are inherited from the mirrored Blender parent.
  for (const name of ['Low_profile_key', 'Low_profile_key001']) root.getObjectByName(name)?.removeFromParent();
}
