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
  const anchor = new T.Uniform(new T.Vector3());
  const cache = new Map<RoomId, T.DataTexture | null>();
  let disposed = false;
  const loader = new HDRLoader();
  function select(scene: T.Scene, studio: T.Texture, room: RoomId | 'corridor', high: boolean) {
    const id = high && room !== 'corridor' ? room : undefined;
    if (id && !cache.has(id)) {
      cache.set(id, null);
      loader.load(rooms[id][0].href, texture => {
        if (disposed) { texture.dispose(); return; }
        // Three prefilters each HDR once, then reuses its roughness mip levels.
        texture.mapping = T.EquirectangularReflectionMapping;
        cache.set(id, texture);
        redraw();
      }, undefined, () => { /* Keep studio lighting if the capture is unavailable. */ });
    }
    const map = id && cache.get(id);
    if (scene.environment === (map || studio)) return;
    scene.environment = map || studio;
    scene.environmentIntensity = map ? .66 : .38;
    // Blender panorama center looks down -Z. Three samples +X at u = .5.
    scene.environmentRotation.y = map ? Math.PI / 2 : 0;
    if (id && map) anchor.value.set(rooms[id][1], 1.48, rooms[id][2]);
    else anchor.value.set(0, 0, 0);
  }
  return {anchor, select, dispose() {
    disposed = true;
    cache.forEach(texture => texture?.dispose());
    cache.clear();
  }};
}
