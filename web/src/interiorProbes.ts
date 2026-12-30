import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import type { RoomId } from './roomCatalog';

// Keep capture coordinates aligned with tools/bake_interiors.py.
const rooms = {
  consult: [new URL('./assets/consult-interior.hdr', import.meta.url), -4.6, 3.1],
  exam: [new URL('./assets/exam-interior.hdr', import.meta.url), 4.6, 3.2],
  lab: [new URL('./assets/lab-interior.hdr', import.meta.url), -4.3, -3.9],
  plan: [new URL('./assets/plan-interior.hdr', import.meta.url), 4.3, -3.9],
} as const;

export function interiorProbes(redraw: () => void) {
  const cache = new Map<RoomId, T.DataTexture | null>();
  const bindings = new Map<T.MeshStandardMaterial, {
    room?: RoomId, anchor: T.Uniform<T.Vector3>, intensity: number, rotation: number
  }>();
  let disposed = false, high = false;
  const loader = new HDRLoader();

  function refresh() {
    for (const [material, binding] of bindings) {
      const id = binding.room;
      const map = high && id ? cache.get(id) || null : null;
      if (material.envMap === map) continue;
      material.envMap = map;
      material.envMapIntensity = map ? .66 : binding.intensity;
      material.envMapRotation.y = map ? Math.PI / 2 : binding.rotation;
      if (map && id) binding.anchor.value.set(rooms[id][1], 1.48, rooms[id][2]);
      else binding.anchor.value.set(0, 0, 0);
      material.needsUpdate = true;
    }
  }

  // A material spanning rooms keeps the neutral studio map. Never switch
  // illumination on a visible surface just because the camera crossed a door.
  function register(root: T.Object3D) {
    const box = new T.Box3();
    root.traverseVisible(mesh => {
      if (!(mesh instanceof T.Mesh)) return;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      box.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
      const west = box.max.x < -1.85, east = box.min.x > 1.85;
      const room = mesh instanceof T.SkinnedMesh ? 'consult' :
        box.max.z < 0 ? west ? 'lab' : east ? 'plan' : undefined :
        box.min.z > 0 ? west ? 'consult' : east ? 'exam' : undefined : undefined;
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        if (!(material instanceof T.MeshStandardMaterial)) continue;
        const existing = bindings.get(material);
        if (existing) {
          if (existing.room !== room) existing.room = undefined;
          continue;
        }
        if (material.envMap) continue;
        const anchor = new T.Uniform(new T.Vector3());
        bindings.set(material, {room, anchor, intensity: material.envMapIntensity, rotation: material.envMapRotation.y});
        const compile = material.onBeforeCompile;
        const key = material.customProgramCacheKey();
        material.customProgramCacheKey = () => key;
        material.onBeforeCompile = function(shader, renderer) {
          compile.call(this, shader, renderer);
          if (shader.uniforms.roomAnchor) shader.uniforms.roomAnchor = anchor;
        };
      }
    });
    refresh();
  }

  function setHigh(enabled: boolean) {
    if (enabled === high) return;
    high = enabled;
    refresh();
    if (!high) return;
    for (const id of Object.keys(rooms) as RoomId[]) {
      if (cache.has(id)) continue;
      cache.set(id, null);
      loader.load(rooms[id][0].href, texture => {
        if (disposed) { texture.dispose(); return; }
        texture.mapping = T.EquirectangularReflectionMapping;
        cache.set(id, texture);
        if (high) { refresh(); redraw(); }
      }, undefined, () => cache.delete(id));
    }
  }
  return {register, setHigh, dispose() {
    disposed = true;
    bindings.clear();
    cache.forEach(texture => texture?.dispose());
    cache.clear();
  }};
}
