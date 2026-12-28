import * as T from 'three';

// Match the Blender material slots after the static furniture has been batched.
// Keep the shader shared across finishes, including meshes with no authored UVs.
function finishFor(name: string) {
  if (name === 'Scanned terrazzo tile') return 1;
  if (/^(Scanned oak veneer|Timber dark|modern_wooden_cabinet)/.test(name)) return 2;
  if (/^(Linen roller shade|modern_arm_chair_01_pillow|Material_25$)/.test(name)) return 3;
  if (/^(Brushed steel|Anodised aluminium|metal_office_desk|metal_stool)/.test(name)) return 4;
  if (/^(Scanned painted plaster|Warm plaster|Cabinet enamel|Eucalyptus|Architectural trim)$/.test(name)) return 5;
  return 0;
}

const grainFunctions = /* glsl */ `
uniform int clinicFinish;
uniform bool highFinish;
float finishHash(vec2 cell) {
  vec3 p = fract(cell.xyx * vec3(.1031,.1030,.0973));
  p += dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z)-.5;
}
float finishNoise(vec2 pos) {
  vec2 i=floor(pos), f=fract(pos);
  f=f*f*(3.-2.*f);
  return mix(mix(finishHash(i),finishHash(i+vec2(1.,0.)),f.x),
             mix(finishHash(i+vec2(0.,1.)),finishHash(i+1.),f.x),f.y);
}
`;

const surfaceDetail = /* glsl */ `
if (highFinish) {
  // Project in metres rather than stretching the grain to each drawer.
  vec3 wp = cameraPosition - vViewPosition * mat3(viewMatrix);
  vec3 axis = abs(nonPerturbedNormal * mat3(viewMatrix));
  vec2 st = axis.y > max(axis.x,axis.z) ? wp.xz : vec2(axis.x > axis.z ? wp.z : wp.x,wp.y);
  vec2 footprint = fwidth(st);
  float pixel = max(footprint.x,footprint.y);
  float relief = 0.;
  if (clinicFinish == 1) {
    #ifdef USE_MAP
      // The scanned floor atlas has three joints per repeat. Carry each
      // joint into the specular lobe so it doesn't shine through the grout.
      vec2 tiles = vMapUv*3.;
      vec2 dist = .5-abs(fract(tiles)-.5);
      vec2 width = max(fwidth(tiles),vec2(.0001));
      vec2 seam = 1.-smoothstep(vec2(.0006),vec2(.0038)+width*.6,dist);
      seam *= min(vec2(1.),vec2(.005)/width);
      float grout = max(seam.x,seam.y);
      float variation = finishHash(floor(tiles));
      diffuseColor.rgb *= (1.+.053*variation)*(1.-.22*grout);
      roughnessFactor = mix(clamp(roughnessFactor*.89+.07*variation,.3,.94),.96,grout);
      relief = -.00036*grout;
    #endif
  } else if (clinicFinish == 2) {
    // Long pores and a slow change of grain across the veneer.
    float bend = finishNoise(st*vec2(3.,8.));
    float bands = finishNoise(vec2(st.x*4.,st.y*51.+bend*1.3));
    float pore = finishNoise(vec2(st.x*30.,st.y*330.+bend*6.))*(1.-smoothstep(.001,.005,pixel));
    diffuseColor.rgb *= 1.+vec3(.12,.15,.18)*bands+.12*pore;
    roughnessFactor = clamp(roughnessFactor*.9+.12*bands+.19*pore,.32,.87);
    relief = .00028*bands+.00013*pore;
  } else if (clinicFinish == 3) {
    // Fade out the thread pattern before it can alias as the camera turns.
    vec2 weave = sin(st*1580.)*(1.-smoothstep(vec2(.0008),vec2(.002),footprint));
    float thread = weave.x*weave.y;
    float fleck = finishNoise(st*100.)*(1.-smoothstep(.003,.01,pixel));
    float nap = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    diffuseColor.rgb *= 1.+.075*thread+.14*fleck+.18*nap;
    roughnessFactor = clamp(.82+.12*fleck,.7,.92);
    relief = .00008*thread+.00022*fleck;
  } else if (clinicFinish == 4) {
    float brush = finishNoise(st*vec2(14.,460.))*(1.-smoothstep(.0008,.004,footprint.y));
    roughnessFactor = clamp(roughnessFactor*.74+.18*brush,.24,.55);
    relief = .00008*brush;
  } else {
    float stipple = finishNoise(st*255.)*(1.-smoothstep(.001,.006,pixel));
    float wash = finishNoise(st*5.);
    roughnessFactor = clamp(roughnessFactor+.09*stipple+.07*wash,.29,1.);
    diffuseColor.rgb *= 1.+.046*wash+.066*stipple;
    relief = .00017*stipple;
  }
  // Convert the height slope to a view-space normal. Preserve the scan's
  // original normal map and avoid extra textures, passes or shadow casters.
  vec3 dx = -dFdx(vViewPosition), dy = -dFdy(vViewPosition);
  vec3 a = cross(dy,normal), b = cross(normal,dx);
  float det = dot(dx,a);
  vec3 slope = (dFdx(relief)*a+dFdy(relief)*b) * sign(det)/max(abs(det),1.e-9);
  normal = normalize(normal-clamp(slope,vec3(-.15),vec3(.15)));
}
`;

export function applyHighMaterials(root: T.Object3D, detailedLight: T.Uniform<boolean>) {
  const seen = new Set<T.MeshStandardMaterial>();
  root.traverseVisible(mesh => {
    if (!(mesh instanceof T.Mesh) || mesh instanceof T.SkinnedMesh) return;
    for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      if (!(mat instanceof T.MeshStandardMaterial) || seen.has(mat) || mat.transparent) continue;
      const finish = finishFor(mat.name);
      if (!finish) continue;
      seen.add(mat);
      const previous = mat.onBeforeCompile;
      const key = mat.customProgramCacheKey();
      mat.customProgramCacheKey = () => key + '/surface-detail-v1';
      mat.onBeforeCompile = (shader, renderer) => {
        previous.call(mat, shader, renderer);
        shader.uniforms.highFinish = detailedLight;
        shader.uniforms.clinicFinish = {value: finish};
        shader.fragmentShader = grainFunctions + shader.fragmentShader.replace(
          '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + surfaceDetail);
      };
      mat.needsUpdate = true;
    }
  });
}
