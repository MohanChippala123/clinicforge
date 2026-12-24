/// <reference types="vite/client" />
import * as T from 'three';
import seatedOcclusion from './assets/alex-seated-occlusion.bin?url&inline';

// The GLB packs Alex's skin, shirt, jeans and shoes into a single atlas.
// The seated bake follows char1's vertex order (24 cosine-weighted rays
// per vertex, 17 cm reach). It moves with the rig, including head turns.
export function refinePatient(root: T.Object3D): void {
  const alex = root.getObjectByName('char1');
  if (!(alex instanceof T.SkinnedMesh) || !(alex.material instanceof T.MeshStandardMaterial)) return;
  const geometry = alex.geometry;
  const encoded = seatedOcclusion.split(',')[1];
  if (!encoded || geometry.hasAttribute('color')) return;
  const samples = atob(encoded);
  if (samples.length !== geometry.getAttribute('position').count) return;

  const colors = new Uint8Array(samples.length * 3);
  for (let i = 0; i < samples.length; i++) {
    // Retain indirect fill in deep folds and let a little more red light
    // survive in the occluded regions of the scan.
    const shade = samples.charCodeAt(i);
    colors[3 * i] = Math.round(255 - .67 * shade);
    colors[3 * i + 1] = Math.round(255 - .72 * shade);
    colors[3 * i + 2] = Math.round(255 - .75 * shade);
  }
  geometry.setAttribute('color', new T.BufferAttribute(colors, 3, true));
  const material = alex.material;
  material.vertexColors = true;
  material.metalness = 0;
  material.roughness = .91;
  material.normalScale.multiplyScalar(.72);
  material.needsUpdate = true;
}
