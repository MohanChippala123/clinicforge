import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const division = 1.65;
const corridorOpenings = [-3.05, 3.05];
const doorwayHalfWidth = 1.30;
const roomCeiling = 2.96;
const roomSides = [[-1, 1], [1, 1], [-1, -1], [1, -1]] as const;

function roomLayer(bounds: T.Box3) {
  if (bounds.min.z < .14 && bounds.max.z > -.14) return 0;
  if (bounds.max.y > roomCeiling || bounds.min.y < -.06) return 0;
  const side = bounds.max.x < -1.78 ? -1 : bounds.min.x > 1.78 ? 1 : 0;
  return side ? roomSides.findIndex(([x, z]) => x === side && z === Math.sign(bounds.max.z)) + 1 : 0;
}

// Project the corners of a room's bounds onto a partition. If every ray
// crosses the same opaque wall section, that room cannot contribute pixels.
function behindCorridorWall(camera: T.Vector3, bounds: T.Box3, wallX: number) {
  if (camera.x < wallX ? bounds.min.x <= wallX : bounds.max.x >= wallX) return false;
  let min = Infinity;
  let max = -Infinity;
  for (const x of [bounds.min.x, bounds.max.x]) {
    const fraction = (wallX - camera.x) / (x - camera.x);
    for (const z of [bounds.min.z, bounds.max.z]) {
      const atWall = T.MathUtils.lerp(camera.z, z, fraction);
      min = Math.min(min, atWall);
      max = Math.max(max, atWall);
    }
  }
  return corridorOpenings.every(z => max < z - doorwayHalfWidth || min > z + doorwayHalfWidth);
}

const stockDirectCall = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
const directLightFragment = T.ShaderChunk.lights_fragment_begin.replaceAll(stockDirectCall,
  `if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) { ${stockDirectCall} }`);

// Beyond a finite point light's radius the stock attenuation is exactly
// zero. Skip normalization and attenuation for those fragments.
const pointLightParameters = T.ShaderChunk.lights_pars_begin.replace(
  /light.direction = normalize\( lVector \);\s*float lightDistance = length\( lVector \);(?=\s*light.color = pointLight.color;)/,
  `float lightDistance = length( lVector );
    if ( pointLight.distance > 0.0 && lightDistance >= pointLight.distance ) {
      light.direction = vec3( 0.0 );
      light.color = vec3( 0.0 );
      light.visible = false;
      return;
    }
    light.direction = normalize( lVector );`,
);

// Approximate the broad ceiling and window emitters with a finite source
// radius. Preserve the original cutoff and direction, but remove the
// inverse-square singularity at the center of a fixture.
const fixtureParameters = pointLightParameters.replace(
  'getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay )',
  `getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay )
    * (lightDistance * lightDistance / (lightDistance * lightDistance + 0.42))`,
);

// The fixture order follows preclinic-authored.json and bake_fixture_shadows.py.
// Select the local sources per fragment so large floor and wall meshes can
// span multiple rooms without lighting leaking through their partitions.
const localFixtures = `
  vec3 surface = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 receiver = surface + (geometryNormal * mat3(viewMatrix)) * 0.08;
  vec4 exposure = texture(fixtureShadows, (receiver.xzy + vec3(8.,8.,0.)) / vec3(16.,16.,3.25));
  bool east = surface.x > 0.;
  bool north = surface.z < 0.;
  int windowIndex = north ? (east ? 1 : 2) : (east ? 0 : 4);
  int ceilingIndex = north ? (east ? 7 : 6) : (east ? 5 : 3);
  int taskIndex = north ? (east ? 13 : 12) : 14;
  int hallIndex = clamp(int(floor((8. - surface.z) * 0.25)), 0, 3);
  int neighbor = hallIndex + (surface.z > 6. - float(hallIndex)*4. ? -1 : 1);
  float roomWeight = smoothstep(0.95, 2.05, abs(surface.x));
  for (int slot = 0; slot < 5; ++slot) {
    if (slot < 3 && roomWeight == 0.) continue;
    if (slot == 2 && east && !north) continue;
    if (slot >= 3 && abs(surface.x) > 2.9) continue;
    if (slot == 4 && (neighbor < 0 || neighbor > 3)) continue;
    int sourceIndex = slot == 0 ? windowIndex : slot == 1 ? ceilingIndex :
      slot == 2 ? taskIndex : 8 + (slot == 3 ? hallIndex : neighbor);
    getPointLightInfo(pointLights[sourceIndex], geometryPosition, directLight);
    if (!directLight.visible || dot(geometryNormal, directLight.direction) <= 0.) continue;
    float lightAccess = exposure[min(slot, 3)];
    directLight.color *= mix(0.13, 1., lightAccess) * (slot < 3 ? roomWeight : 1.);
    ${stockDirectCall}
  }
`;
const roomLighting = directLightFragment.replace(
  /#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS; i \+\+ \)[\s\S]*?#pragma unroll_loop_end/,
  localFixtures,
);

// Keep the first frame independent of the optional baked probe download.
export function loadRoomProbes(onReady: () => void, shadows = false) {
  const width = shadows ? 128 : 192;
  const depth = shadows ? 26 : 40;
  const values = new Uint8Array(width * width * depth * (shadows ? 4 : 1));
  const probes = new T.Data3DTexture(values, width, width, depth);
  if (shadows) values.fill(255);
  probes.format = shadows ? T.RGBAFormat : T.RedFormat;
  probes.minFilter = probes.magFilter = T.LinearFilter;
  probes.needsUpdate = true;
  const controller = new AbortController();
  probes.addEventListener('dispose', () => controller.abort());
  const url = shadows ? new URL('./assets/fixture-shadows.bin.gz', import.meta.url)
    : new URL('./assets/clinic-probes.bin.gz', import.meta.url);
  fetch(url, {signal: controller.signal}).then(async response => {
    if (!response.ok || !response.body) throw Error('Missing room probes');
    const decoded = response.body.pipeThrough(new DecompressionStream('gzip'));
    const data = new Uint8Array(await new Response(decoded).arrayBuffer());
    if (controller.signal.aborted) return;
    if (data.length !== values.length) throw Error('Invalid room probe dimensions');
    values.set(data);
    probes.needsUpdate = true;
    onReady();
  }).catch(error => {
    if (!controller.signal.aborted) console.warn('Room probes unavailable', error);
  });
  return probes;
}

// Cycles rendered a 16 m square from above in Blender's XY plane.
// Three's horizontal axes are X and -Z. Keep the bake independent of
// individual mesh UVs so it stays aligned after static batching.
const contactLighting = `
  vec3 clinicPosition = cameraPosition - vViewPosition * mat3(viewMatrix);
  float height = clinicPosition.y;
  float floorWeight = 1.0 - smoothstep(0.035, 0.16, height);
  float contact = texture2D(clinicContact, vec2(0.5) + clinicPosition.xz * vec2(0.0625, -0.0625)).r;
  // Sample on the exposed side of each surface to avoid self-shadowing.
  vec3 probePoint = clinicPosition + (geometryNormal * mat3(viewMatrix)) * 0.135;
  vec3 probeUV = (probePoint.xzy + vec3(8., 8., 0.)) / vec3(16., 16., 40./12.);
  float obstruction = texture(clinicProbes, probeUV).r;
  float enclosure = smoothstep(0.13, 0.66, obstruction);
  float edge = min(abs(height), abs(3.0 - height));
  float edgeShade = 1.0 - 0.19 * (1.0 - smoothstep(0.0, 0.45, edge));
  float side = min(7.42 - abs(clinicPosition.x), 7.92 - abs(clinicPosition.z));
  float corner = 1.0 - smoothstep(0.0, 0.7, side);
  float visibility = mix(edgeShade - 0.10 * corner, contact, floorWeight);
  visibility *= 1.0 - enclosure * (0.72 - 0.48 * floorWeight);
  // Cool skylight reaches window-facing surfaces. Mask it with the
  // baked window visibility so the light stops behind furnishings.
  vec3 worldNormal = geometryNormal * mat3(viewMatrix);
  float windowZ = clinicPosition.x < 0. && clinicPosition.z > 0. ? 3. : sign(clinicPosition.z) * 4.7;
  vec3 toWindow = vec3(sign(clinicPosition.x) * 7.3, 1.93, windowZ) - clinicPosition;
  float sky = max(0., dot(worldNormal, normalize(toWindow)));
  float reach = 1. - smoothstep(0.5, 5.4, length(toWindow));
  float access = exposure.r;
  reflectedLight.indirectDiffuse += material.diffuseContribution * vec3(.22,.29,.36) * sky * reach * access;
  reflectedLight.directSpecular *= (1.0 - 0.48 * enclosure) * mix(1., contact, floorWeight);
  reflectedLight.indirectDiffuse *= mix(0.20, 1.0, visibility);
  reflectedLight.indirectSpecular *= mix(0.45, 1.0, visibility);
  reflectedLight.directDiffuse *= mix(0.29, 1.0, visibility);
`;

export function skipUnlitShading(root: T.Object3D, contactMap?: T.Texture, probes?: T.Data3DTexture, shadows?: T.Data3DTexture) {
  const materials = new Set<T.MeshStandardMaterial>();
  root.traverseVisible(object => {
    if (!(object instanceof T.Mesh)) return;
    const list = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of list) {
      if (material instanceof T.MeshStandardMaterial
        && !(material instanceof T.MeshPhysicalMaterial && material.transmission > 0)) materials.add(material);
    }
  });
  for (const material of materials) {
    material.customProgramCacheKey = () => contactMap ? 'clinic-contact' : 'clinic-standard';
    material.onBeforeCompile = shader => {
      if (contactMap && probes && shadows) {
        shader.uniforms.fixtureShadows = {value: shadows};
        shader.uniforms.clinicProbes = {value: probes};
        shader.uniforms.clinicContact = {value: contactMap};
        shader.fragmentShader = 'uniform highp sampler3D fixtureShadows, clinicProbes; uniform sampler2D clinicContact;\n' + shader.fragmentShader
          .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + contactLighting);
      }
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <lights_pars_begin>', contactMap ? fixtureParameters : pointLightParameters)
        .replace('#include <lights_fragment_begin>', shadows ? roomLighting : directLightFragment);
    };
    material.needsUpdate = true;
  }
}

export function prepareClinicRendering(scene: T.Scene, clickableScreens: ReadonlyMap<T.Mesh, unknown>) {
  const roomBounds = roomSides.map(() => new T.Box3());
  const batches = new Map<string, T.Mesh<T.BufferGeometry, T.Material>[]>();
  const bounds = new T.Box3();
  const center = new T.Vector3();

  scene.updateMatrixWorld(true);
  scene.traverseVisible(object => {
    if (!(object instanceof T.Mesh) || object instanceof T.SkinnedMesh || object instanceof T.InstancedMesh) return;
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    bounds.copy(object.geometry.boundingBox!).applyMatrix4(object.matrixWorld);
    const layer = roomLayer(bounds);
    object.layers.set(layer);
    if (layer) roomBounds[layer - 1].union(bounds);
    if (Array.isArray(object.material) || object.material.transparent || object.geometry.groups.length > 1
      || object.morphTargetInfluences || clickableScreens.has(object) || object.children.length
      || (!object.geometry.index && object.matrixWorld.determinant() < 0) || object.customDepthMaterial || object.customDistanceMaterial) return;

    // Retain separate frustum bounds by grouping nearby fixtures only.
    bounds.getCenter(center);
    const geometry: T.BufferGeometry = object.geometry;
    const layout = Object.entries(geometry.attributes).sort(([a], [b]) => a.localeCompare(b))
      .map(([name, attribute]) => `${name}:${attribute.itemSize}:${attribute.normalized}:${attribute.array.constructor.name}`).join(',');
    const key = [object.material.id, layer, Math.floor(center.x / 3), Math.floor(center.z / 3),
      object.castShadow, object.receiveShadow, object.renderOrder, Boolean(geometry.index), layout].join('/');
    const meshes = batches.get(key) ?? [];
    meshes.push(object as T.Mesh<T.BufferGeometry, T.Material>);
    batches.set(key, meshes);
  });

  const superseded = new Set<T.BufferGeometry>();
  for (const meshes of batches.values()) {
    if (meshes.length < 3) continue;
    const parts = meshes.map(mesh => {
      const geometry = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
      if (mesh.matrixWorld.determinant() < 0 && geometry.index) {
        // The imported clinic is mirrored on Z. Bake that orientation while
        // retaining the face winding and tangent handedness its renderer used.
        const index = geometry.index;
        for (let i = 0; i < index.count; i += 3) {
          const second = index.getX(i + 1);
          index.setX(i + 1, index.getX(i + 2));
          index.setX(i + 2, second);
        }
        const tangent = geometry.getAttribute('tangent');
        if (tangent) for (let i = 0; i < tangent.count; i++) tangent.setW(i, -tangent.getW(i));
      }
      return geometry;
    });
    const geometry = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    if (!geometry) continue;
    const source = meshes[0];
    const batch = new T.Mesh(geometry, source.material);
    batch.layers.mask = source.layers.mask;
    batch.castShadow = source.castShadow;
    batch.receiveShadow = source.receiveShadow;
    batch.renderOrder = source.renderOrder;
    scene.add(batch);
    for (const mesh of meshes) {
      superseded.add(mesh.geometry);
      mesh.removeFromParent();
    }
  }
  scene.traverse(object => {
    if (object instanceof T.Mesh) superseded.delete(object.geometry);
  });
  superseded.forEach(geometry => geometry.dispose());

  // A doorway can expose a sliver of a room while the partition still
  // obscures most of its furniture. Test the static batches individually.
  const fixtures: {mesh: T.Mesh; mask: number; box: T.Box3}[] = [];
  scene.traverseVisible(mesh => {
    if (!(mesh instanceof T.Mesh) || mesh.layers.mask === 1 || mesh.children.length
      || mesh instanceof T.SkinnedMesh || mesh.morphTargetInfluences || clickableScreens.has(mesh)) return;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox!.clone().applyMatrix4(mesh.matrixWorld);
    fixtures.push({mesh, mask: mesh.layers.mask, box});
  });
  let firstPass = true;
  const previous = new T.Vector3(Infinity, Infinity, Infinity);
  return (camera: T.PerspectiveCamera) => {
    const position = camera.position;
    // Include every caster while the cached shadow map is generated.
    if (firstPass) {
      firstPass = false;
      camera.layers.enableAll();
      return;
    }
    if (!position.equals(previous)) {
      previous.copy(position);
      for (const {mesh, mask, box} of fixtures) {
        const occluded = behindCorridorWall(position, box, -division)
          || behindCorridorWall(position, box, division);
        mesh.layers.mask = occluded ? 0 : mask;
      }
    }
    camera.layers.set(0);
    for (const [index, bounds] of roomBounds.entries()) {
      const [side, half] = roomSides[index];
      const behindDivider = side * position.x > 1.79 && half * position.z < -.14;
      if (!bounds.isEmpty() && !behindDivider
        && !behindCorridorWall(position, bounds, -division)
        && !behindCorridorWall(position, bounds, division)) camera.layers.enable(index + 1);
    }
  };
}
