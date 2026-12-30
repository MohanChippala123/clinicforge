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
  float roomWeight = smoothstep(0.95, 2.05, abs(surface.x));
  ${[
    [4, 3, 14], [0, 5], [2, 6, 12], [1, 7, 13],
  ].map((indices, room) => `
    if (surface.x ${room % 2 ? '>' : '<'} 0. && surface.z ${room < 2 ? '>' : '<'} 0. && roomWeight > 0.) {
      ${indices.map((index, channel) => shadeFixture(index, channel)).join('\n')}
    }`).join('\n')}
  if (abs(surface.x) < 2.9) {
    ${[8,9,10,11].map(index => shadeFixture(index, 3)).join('\n')}
  }
`;

// Static uniform indices let older WebGL drivers avoid copying the entire
// point-light array into registers for each lookup.
function shadeFixture(index: number, channel: number) {
  return `
    getPointLightInfo(pointLights[${index}], geometryPosition, directLight);
    if (directLight.visible && dot(geometryNormal, directLight.direction) > 0.) {
      directLight.color *= mix(0.08, 1., exposure[${channel}])${channel < 3 ? ' * roomWeight' : ''};
      ${stockDirectCall}
    }`;
}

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
// Project glossy rays onto the walls, floor or ceiling before looking them
// up from the capture point. Diffuse irradiance stays direction-only.
const interiorEnvironment = T.ShaderChunk.envmap_physical_pars_fragment.replace(
  'envMapRotation * reflectVec', 'envMapRotation * roomReflection( reflectVec, roughness )'
);
const reflectionProjection = `
uniform vec3 roomAnchor;
vec3 roomReflection(vec3 ray, float roughness) {
  if (roomAnchor.y == 0. || roughness >= .8) return ray;
  vec3 point = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 center = vec3(sign(roomAnchor.x)*4.5, 1.5, sign(roomAnchor.z)*4.);
  vec3 local = point-center;
  vec3 extent = vec3(2.87,1.5,3.91);
  if (any(greaterThan(abs(local),extent))) return ray;
  vec3 distances = (extent-sign(ray)*local)/max(abs(ray),vec3(.0001));
  float hit = min(distances.x,min(distances.y,distances.z));
  vec3 corrected = normalize(point+ray*hit-roomAnchor);
  return mix(corrected,ray,smoothstep(.38,.8,roughness));
}
`;

const contactLighting = `
  vec3 clinicPosition = surface;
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
  float access = exposure.r * roomWeight;
  // Diffuse floor return warms undersides, while window spill wraps around
  // curved surfaces. Reuse the existing visibility samples in all presets.
  float floorReturn = (1. - smoothstep(.0,2.45,height)) * max(0.,.55-worldNormal.y);
  float wrap = max(0.,.35+.65*dot(worldNormal,normalize(toWindow)));
  reflectedLight.indirectDiffuse += material.diffuseContribution * (
    vec3(.135,.098,.067)*floorReturn*(1.-enclosure) +
    vec3(.16,.21,.27)*reach*access*wrap);
  // Fade the broad fixture contribution on ceiling surfaces facing down.
  // Keep the luminous panels themselves emissive.
  float ceiling = smoothstep(2.70,2.94,height) * max(0.,-worldNormal.y);
  reflectedLight.directDiffuse *= 1. - .58 * ceiling;
  reflectedLight.directSpecular *= 1. - .76 * ceiling;
  // Diffuse sky bounce reaches the floor through the existing window mask.
  float bounce = max(worldNormal.y,0.) * reach * access;
  reflectedLight.indirectDiffuse += material.diffuseContribution * vec3(.13,.17,.21) * bounce;
  reflectedLight.indirectDiffuse += material.diffuseContribution * vec3(.32,.42,.54) * sky * reach * access;
  reflectedLight.directSpecular *= (1.0 - 0.48 * enclosure) * mix(1., contact, floorWeight);
  if (clinicDetail) {
    // Local task lamp pool on the planning desktop, masked to the
    // worktop so light cannot leak through the desk to the floor.
    if (surface.z < -3.22 && surface.z > -3.98 && surface.x > 4.21 &&
        surface.x < 5.99 && height > .78 && height < .83) {
      vec2 delta=(surface.xz-vec2(4.76,-3.51))*vec2(2.3,2.9);
      float pool=(1.-smoothstep(.04,1.,dot(delta,delta)))*max(0.,worldNormal.y);
      reflectedLight.directDiffuse+=material.diffuseContribution*pool*vec3(1.35,.91,.49);
    }
    // Blend near-surface and broad occlusion at the baked probe spacing.
    vec3 stepUV = worldNormal.xzy * vec3(.0052,.0052,.025);
    float closeAO = texture(clinicProbes, probeUV - stepUV).r;
    float broadAO = texture(clinicProbes, probeUV + stepUV * 1.6).r;
    float cavity = smoothstep(.16,.81,closeAO*.65 + broadAO*.35);
    // Temper the flat environment fill in recesses. The warm floor and
    // cool window bounces below are only added to exposed surfaces.
    float air = (1.-.65*cavity)*(1.-.4*enclosure);
    visibility *= 1. - .29*cavity;
    reflectedLight.indirectDiffuse *= mix(.66,.96,air);
    reflectedLight.directSpecular *= mix(.62,.93,air);
    float daylight = reach * access * air;
    float facing = dot(worldNormal,normalize(toWindow));
    float windowWrap = smoothstep(-.48,.94,facing);
    reflectedLight.indirectDiffuse += material.diffuseContribution * (
      vec3(.40,.55,.76)*daylight*windowWrap +
      vec3(.14,.088,.045)*floorReturn*air);
    // Spread the bright core of the point proxies into a softer pool.
    // Keep the ceiling from flattening into an overexposed white sheet.
    float shoulder = max(0.,dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))-.65);
    reflectedLight.directDiffuse *= (1.-.21*ceiling)/(1.+.16*shoulder);
  }
  // Use the actual smaller dimensions of the frosted glass inserts on
  // High. Their diffused transmission has a wider penumbra than clear glass.
  bool garden = surface.x < 0. && surface.z > 0.;
  vec2 halfPane = vec2(garden ? 1.58 : 1.12,.77);
  if (clinicDetail && !garden) halfPane = vec2(.955,.60);
  if (roomWeight > .0 && (clinicDetail || access > .01)) {
    float travel=max(0.,(clinicDetail ? 7.27 : 7.3)-abs(surface.x));
    float slant=sign(surface.z)*(clinicDetail ? .18 : .34);
    float slope=clinicDetail ? .74 : .58;
    vec2 pane=surface.zy+travel*vec2(slant,slope)-vec2(windowZ,clinicDetail ? 1.9 : 1.85);
    float spread=.045+.055*travel;
    if (clinicDetail) spread = garden ? .012+.012*travel : .09+.058*travel;
    vec2 opening=1.-smoothstep(halfPane-spread,halfPane+spread,abs(pane));
    float frame=1.-.56*(1.-smoothstep(.0,.035+spread,abs(abs(pane.x)-halfPane.x/3.)));
    float incidence=max(0.,dot(worldNormal,normalize(vec3(sign(surface.x),slope,slant))));
    float sun=opening.x*opening.y*frame*incidence*roomWeight*access;
    vec3 sunlight=vec3(1.18,1.01,.77);
    if (clinicDetail) {
      sunlight = garden ? vec3(7.2,5.7,3.7) : vec3(3.4,3.2,2.95);
      if (opening.x*opening.y*incidence > .0 && textureSize(windowDepth,0).x > 1) {
        // Each channel is a window. Compare depths before filtering so
        // silhouettes stay intact where a counter meets the floor.
        int channel=(surface.x>0. ? 1 : 0)+(surface.z<0. ? 2 : 0);
        vec2 uv=pane*vec2(.25,.5)+.5;
        vec2 d=vec2(.0016,.0032)*(garden ? 1. : 2.);
        vec4 depth=vec4(texture(windowDepth,uv+d)[channel],texture(windowDepth,uv-d)[channel],
          texture(windowDepth,uv+vec2(d.x,-d.y))[channel],texture(windowDepth,uv+vec2(-d.x,d.y))[channel]);
        float lit=dot(smoothstep(vec4(travel-.055),vec4(travel-.019),depth),vec4(.25));
        sun=opening.x*opening.y*frame*incidence*roomWeight*lit;
      }
      // A broad skirt of reflected light around the sunlit patch.
      vec2 skirt=1.-smoothstep(halfPane,halfPane+vec2(.95,.72),abs(pane));
      reflectedLight.indirectDiffuse += material.diffuseContribution *
        vec3(.19,.155,.105)*skirt.x*skirt.y*incidence*access;
    }
    reflectedLight.directDiffuse += material.diffuseContribution * sunlight*sun;
  }
  if (clinicDetail && worldNormal.y>.78) {
    // Intersect only upward facing floors and counters with the glazing
    // and ceiling panels. No screen-space readback or additional scene pass.
    float counter = smoothstep(.65,.76,height)*(1.-smoothstep(1.07,1.18,height));
    float strength = max(floorWeight*contact,counter*.52);
    if (strength>.01) {
      vec3 ray = reflect(normalize(surface-cameraPosition),worldNormal);
      float sheen = pow(1.-clamp(ray.y,0.,1.),3.);
      float rough = clamp(material.roughness,.18,1.);
      vec3 gloss=vec3(0.);
      if (roomWeight>.0 && ray.x*sign(surface.x)>.05) {
        float distanceX=toWindow.x/ray.x;
        vec2 hit=(surface+ray*distanceX).zy-vec2(windowZ,1.90);
        float blur=.075+rough*(garden ? .108 : .145)*abs(distanceX);
        vec2 paneMask=1.-smoothstep(halfPane-blur,halfPane+blur,abs(hit));
        float bars = garden ? smoothstep(.0,.055+blur,abs(abs(hit.x)-halfPane.x/3.)) : 1.;
        gloss=vec3(.38,.49,.64)*paneMask.x*paneMask.y*access*mix(.62,1.,bars);
      }
      if (ray.y>.08) {
        vec2 hit=surface.xz+ray.xz*((2.88-height)/ray.y);
        if (abs(surface.x)<1.65) {
          float panel=abs(mod(hit.y,4.)-2.);
          gloss+=vec3(.16,.175,.18)*(1.-smoothstep(.05,.72,abs(hit.x)))*
            (1.-smoothstep(.2,1.35,panel))*(1.-smoothstep(7.,8.,abs(hit.y)))*exposure.a;
        } else if (hit.x*surface.x>0. && hit.y*surface.z>0.) {
          // Diffuser panels are 1.05 x .58 m at x = +/-4.60. The lab
          // uses task strips, and planning only has the inner panel.
          float dz=abs(abs(hit.y)-1.80);
          if (surface.z>0.) dz=min(dz,abs(hit.y-5.50));
          if (surface.z>0. || surface.x>0.) {
            vec2 blur=vec2(.08+.31*rough/max(.35,ray.y));
            vec2 panel=1.-smoothstep(vec2(.525,.29)-blur,vec2(.525,.29)+blur,
              vec2(abs(abs(hit.x)-4.60),dz));
            gloss+=vec3(.23,.208,.175)*panel.x*panel.y*exposure.g*roomWeight;
          }
        }
      }
      reflectedLight.indirectSpecular += gloss*(.25+sheen)*strength*(1.12-.32*rough);
    }
  }
  reflectedLight.indirectDiffuse *= mix(0.20, 1.0, visibility);
  reflectedLight.indirectSpecular *= mix(0.45, 1.0, visibility);
  reflectedLight.directDiffuse *= mix(0.29, 1.0, visibility);
`;

export function skipUnlitShading(root: T.Object3D, contactMap?: T.Texture, probes?: T.Data3DTexture, shadows?: T.Data3DTexture, detailedLight = new T.Uniform(false), windowDepth = new T.Uniform<T.DataTexture|null>(null), roomAnchor = new T.Uniform(new T.Vector3())) {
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
        shader.uniforms.clinicDetail = detailedLight;
        shader.uniforms.windowDepth = windowDepth;
        shader.uniforms.roomAnchor = roomAnchor;
        shader.fragmentShader = shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',
          reflectionProjection + interiorEnvironment);
        shader.uniforms.fixtureShadows = {value: shadows};
        shader.uniforms.clinicProbes = {value: probes};
        shader.uniforms.clinicContact = {value: contactMap};
        shader.fragmentShader = 'uniform bool clinicDetail; uniform highp sampler3D fixtureShadows, clinicProbes; uniform highp sampler2D windowDepth; uniform sampler2D clinicContact;\n' + shader.fragmentShader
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
  type Fixture = {mesh: T.Mesh; mask: number; box: T.Box3; blocked: boolean};
  // Layer zero holds shared architecture. Each remaining layer belongs to
  // one room, so rejecting its bounds skips all of its per-fixture tests.
  const groups = Array.from({length: roomBounds.length + 1}, () => ({
    fixtures: [] as Fixture[], lastEye: new T.Vector3(Infinity, Infinity, Infinity),
  }));
  for (const bounds of roomBounds) if (!bounds.isEmpty()) bounds.expandByScalar(.002);
  scene.traverseVisible(mesh => {
    if (!(mesh instanceof T.Mesh) || !mesh.frustumCulled || mesh.children.length
      || mesh instanceof T.SkinnedMesh || mesh instanceof T.InstancedMesh || mesh.morphTargetInfluences || clickableScreens.has(mesh)) return;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox!.clone().applyMatrix4(mesh.matrixWorld);
    box.expandByScalar(.002);
    const mask = mesh.layers.mask;
    groups[Math.log2(mask)].fixtures.push({mesh, mask, box, blocked: false});
  });
  const frustum = new T.Frustum();
  const projection = new T.Matrix4();
  const lastProjection = new T.Matrix4();
  let firstPass = true;
  let visibleLayers = 1;
  const total = groups.reduce((n, group) => n + group.fixtures.length, 0);
  let culled = 0;
  let cullingActive = false;
  return (camera: T.PerspectiveCamera, enabled = true) => {
    // The first draw builds the static shadow map with every caster.
    if (firstPass || !enabled) {
      firstPass = false;
      // A previous view may have zeroed individual masks. Restore them once
      // when switching to High, including fixtures in currently hidden rooms.
      if (cullingActive) {
        for (const group of groups) {
          for (const {mesh, mask} of group.fixtures) mesh.layers.mask = mask;
        }
        cullingActive = false;
      }
      camera.layers.enableAll();
      return 0;
    }
    camera.updateMatrixWorld();
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (cullingActive && projection.equals(lastProjection)) {
      camera.layers.mask = visibleLayers;
      return culled;
    }
    cullingActive = true;
    lastProjection.copy(projection);
    frustum.setFromProjectionMatrix(projection);
    const position = camera.position;
    visibleLayers = 1;
    culled = total;
    for (let layer = 0; layer < groups.length; layer++) {
      if (layer) {
        const bounds = roomBounds[layer - 1];
        if (bounds.isEmpty() || !frustum.intersectsBox(bounds)) continue;
        const [side, half] = roomSides[layer - 1];
        if (side * position.x > 1.79 && half * position.z < -.14) continue;
        if (behindCorridorWall(position, bounds, -division)
          || behindCorridorWall(position, bounds, division)) continue;
        visibleLayers |= 1 << layer;
      }
      // A hidden room may have been skipped while the player walked.
      // Check its own last eye position before reusing partition results.
      const {fixtures, lastEye} = groups[layer];
      const moved = !lastEye.equals(position);
      if (moved) lastEye.copy(position);
      for (const fixture of fixtures) {
        const {mesh, mask, box} = fixture;
        if (moved && layer) {
          fixture.blocked = behindCorridorWall(position, box, -division)
            || behindCorridorWall(position, box, division);
        }
        mesh.layers.mask = !fixture.blocked && frustum.intersectsBox(box) ? mask : 0;
        if (mesh.layers.mask) culled--;
      }
    }
    camera.layers.mask = visibleLayers;
    return culled;
  };
}

// The authored clock is the clinic's only transmissive object. Three renders
// all opaque surfaces a second time for its glass. Keep the original full-size
// MSAA target, mip chain and physical material, but restrict the extra draws
// to a padded sub-frustum around the glass. No changes to the main pass.
export function boundClockTransmission(renderer:T.WebGLRenderer,scene:T.Scene) {
  const glass:T.Mesh[]=[];
  scene.traverseVisible(object=>{
    if(!(object instanceof T.Mesh)) return;
    const materials=Array.isArray(object.material)?object.material:[object.material];
    for(const material of materials) {
      if(material instanceof T.MeshPhysicalMaterial && material.transmission>0) glass.push(object);
    }
  });
  const clock=glass[0];
  if(glass.length!==1 || !(clock.material instanceof T.MeshPhysicalMaterial)
    || clock.material.name!=='wall_clock_glass' || clock.material.thickness!==0) return;

  const bounds=new T.Box3().setFromObject(clock);
  const viewBounds=new T.Box3(), projection=new T.Matrix4(), crop=new T.Matrix4();
  const rect=new T.Vector4(), area=new T.Frustum();
  const draw=renderer.renderBufferDirect.bind(renderer);
  let pass:T.WebGLRenderTarget|null=null;
  let clipped=false;
  renderer.renderBufferDirect=(camera,world,geometry,material,object,group)=>{
    const target=renderer.getRenderTarget();
    if(!target) pass=null;
    else if(world===scene && target.samples>=4 && target.texture.generateMipmaps
      && renderer.toneMapping===T.NoToneMapping && camera instanceof T.PerspectiveCamera) {
      if(target!==pass){
        pass=target;
        clipped=false;
        viewBounds.copy(bounds).applyMatrix4(camera.matrixWorldInverse);
        // Projection is unbounded if the near plane intersects the clock.
        if(viewBounds.max.z < -camera.near){
          viewBounds.applyMatrix4(camera.projectionMatrix);
          const w=target.width,h=target.height;
          // Zero thickness means no displaced rays. Include both bicubic mip
          // footprints (authored roughness map peaks at 91/255) and MSAA edges.
          const pad=4*Math.pow(2,Math.ceil(Math.log2(w)*.4))+4;
          const left=Math.max(0,Math.floor((viewBounds.min.x+1)*w*.5)-pad);
          const right=Math.min(w,Math.ceil((viewBounds.max.x+1)*w*.5)+pad);
          const bottom=Math.max(0,Math.floor((viewBounds.min.y+1)*h*.5)-pad);
          const top=Math.min(h,Math.ceil((viewBounds.max.y+1)*h*.5)+pad);
          const width=right-left,height=top-bottom;
          if(width>0 && height>0 && width*height<w*h*.9){
            rect.set(left,bottom,width,height);
            // WebGLRenderer restores the default scissor on target change.
            renderer.state.scissor(rect);
            renderer.state.setScissorTest(true);
            crop.set(w/width,0,0,(w-left-right)/width,
              0,h/height,0,(h-bottom-top)/height,0,0,1,0,0,0,0,1);
            projection.multiplyMatrices(crop,camera.projectionMatrix).multiply(camera.matrixWorldInverse);
            area.setFromProjectionMatrix(projection);
            clipped=true;
          }
        }
      }
      if(clipped && object.frustumCulled && !area.intersectsObject(object))return;
    }
    draw(camera,world,geometry,material,object,group);
  };
}
