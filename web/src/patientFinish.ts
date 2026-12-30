/// <reference types="vite/client" />
import * as T from 'three';
import seatedOcclusion from './assets/alex-seated-occlusion.bin?url&inline';

const bakes:Record<string,string> = {
  'Dev Shah':new URL('./assets/dev-seated-occlusion.bin',import.meta.url).href,
  'Jordan Ellis':new URL('./assets/jordan-seated-occlusion.bin',import.meta.url).href,
  'Sam Rivera':new URL('./assets/sam-seated-occlusion.bin',import.meta.url).href,
};

export async function loadPatientShading(patient:string) {
  if (!bakes[patient]) return undefined;
  try {
    const response=await fetch(bakes[patient]);
    if(response.ok) return new Uint8Array(await response.arrayBuffer());
  } catch { /* Keep the original material when the bake is unavailable. */ }
}

// Bake coordinates follow each scan's own vertex order, including UV seams.
export function refinePatient(root:T.Object3D, replacement:boolean, bake?:Uint8Array) {
  const mesh = root.getObjectByProperty('isSkinnedMesh',true);
  if (!(mesh instanceof T.SkinnedMesh) || !(mesh.material instanceof T.MeshStandardMaterial)) return;
  const geometry = mesh.geometry;
  const samples = replacement ? bake : Uint8Array.from(atob(seatedOcclusion.split(',')[1]),c=>c.charCodeAt(0));
  if (!samples || geometry.hasAttribute('color') || samples.length !== geometry.getAttribute('position').count) return;

  const colors = new Uint8Array(samples.length * 3);
  for (let i = 0; i < samples.length; i++) {
    // Retain indirect fill in deep folds and let a little more red light
    // survive in the occluded regions of the scan.
    const shade = samples[i];
    colors[3 * i] = Math.round(255 - .67 * shade);
    colors[3 * i + 1] = Math.round(255 - .72 * shade);
    colors[3 * i + 2] = Math.round(255 - .75 * shade);
  }
  geometry.setAttribute('color', new T.BufferAttribute(colors, 3, true));
  const material = mesh.material;
  material.vertexColors = true;
  material.metalness = 0;
  material.roughness = .91;
  material.normalScale.multiplyScalar(.72);
  material.needsUpdate = true;
}

// Edit the idle clip once, in the chair's coordinate frame. The same rig
// names are shared across scans but the wrist orientation and reach differ.
export function fitSeatedPose(root:T.Object3D,clip:T.AnimationClip,patient:string) {
  root.updateWorldMatrix(true,true);
  const dev=patient==='Dev Shah';
  const sam=patient==='Sam Rivera';
  const jordan=patient==='Jordan Ellis';
  const frame=root.getObjectByName('Armature')?.parent;
  if(!frame)return;
  const chair=frame.getWorldQuaternion(new T.Quaternion());
  const adjust=(name:string,axis:T.Vector3,angle:number)=>{
    const bone=root.getObjectByName(name);
    const track=clip.tracks.find(t=>t.name===name+'.quaternion');
    if(!bone?.parent || !track)return;
    const local=axis.applyQuaternion(chair).applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize();
    const rotation=new T.Quaternion().setFromAxisAngle(local,angle);
    const q=new T.Quaternion();
    for(let i=0;i<track.values.length;i+=4)
      q.fromArray(track.values,i).premultiply(rotation).normalize().toArray(track.values,i);
  };
  for(const [side,sign] of [['Left',1],['Right',-1]] as const){
    const bend=dev ? .31 : sam ? .075 : jordan ? .17 : .12;
    adjust(side+'ForeArm',new T.Vector3(1,0,0),bend+(sign===1?.025:0));
    adjust(side+'ForeArm',new T.Vector3(0,1,0),-sign*(dev ? .12 : .06));
    if(dev) {
      adjust(side+'Hand',new T.Vector3(-sign*.455,-.24,1),-sign*2.58);
      adjust(side+'Hand',new T.Vector3(1,0,0),-.36);
    }
    else adjust(side+'Hand',new T.Vector3(1,0,0),-.17);
  }
  clip.resetDuration();
}

// Each scan packs skin, hair, shoes and clothing into one texture. Weight the
// exposed regions using the rig so a red shirt never gets the face treatment.
// The weight travels with the idle animation, without a second mesh or pass.
export function enhancePatient(root:T.Object3D, detailedLight:T.Uniform<boolean>) {
  const mesh = root.getObjectByProperty('isSkinnedMesh',true);
  if (!(mesh instanceof T.SkinnedMesh) || !(mesh.material instanceof T.MeshStandardMaterial)) return;
  const joints = mesh.geometry.getAttribute('skinIndex');
  const weights = mesh.geometry.getAttribute('skinWeight');
  if (!joints || !weights) return;
  const exposed = mesh.skeleton.bones.map(bone => /^(head.*|neck|(left|right)(forearm|hand|arm))$/i.test(bone.name));
  const mask = new Uint8Array(joints.count);
  for (let i=0; i<mask.length; i++) {
    let influence=0;
    for (let j=0; j<4; j++) {
      if (exposed[joints.getComponent(i,j)]) influence+=weights.getComponent(i,j);
    }
    mask[i]=Math.round(255*Math.min(1,influence));
  }
  mesh.geometry.setAttribute('exposedRegion',new T.BufferAttribute(mask,1,true));

  const material = mesh.material;
  const previous = material.onBeforeCompile.bind(material);
  const baseKey = material.customProgramCacheKey();
  material.customProgramCacheKey=()=>baseKey+'-patient-v1';
  material.onBeforeCompile=(shader,renderer)=>{
    previous(shader,renderer);
    shader.uniforms.patientDetail=detailedLight;
    shader.vertexShader='attribute float exposedRegion; varying float vExposedRegion;\n'+
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvExposedRegion=exposedRegion;');
    shader.fragmentShader='uniform bool patientDetail; varying float vExposedRegion;\n'+
      shader.fragmentShader.replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        float skinWeightMask=0.;
        if (patientDetail) {
          // Reject neutral shirt cuffs, dark hair and coloured sleeves. The
          // continuous transition also preserves the edges of facial hair.
          vec3 albedo=diffuseColor.rgb;
          float warmth=(albedo.r-albedo.b)/max(.03,albedo.r+albedo.b);
          skinWeightMask=vExposedRegion*smoothstep(.06,.30,warmth)
            *smoothstep(.025,.11,albedo.r)*(1.-smoothstep(.68,.94,warmth));
          metalnessFactor=0.;
          roughnessFactor=clamp(roughnessFactor,.64,.94)-.12*skinWeightMask;
          // Preserve contrast in the highlights already present in the scan.
          diffuseColor.rgb*=1.-.15*smoothstep(.24,.84,max(albedo.r,max(albedo.g,albedo.b)));
        }
      `).replace('#include <opaque_fragment>', `
        if (patientDetail) {
          vec3 n=normal*mat3(viewMatrix);
          vec3 pt=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 windowDir=normalize(vec3(-7.3,1.93,3.)-pt);
          float facing=dot(n,windowDir);
          float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          // Compress bright window light on the skin without flattening
          // the darker beard, eyebrows or folds in clothing.
          float luminance=dot(outgoingLight,vec3(.2126,.7152,.0722));
          outgoingLight/=1.+skinWeightMask*.48*max(0.,luminance-.44);
          float cheek=max(0.,dot(n,normalize(vec3(.76,.35,.54))));
          outgoingLight+=skinWeightMask*diffuseColor.rgb*vec3(.18,.17,.15)*cheek;
          // Broad, warm scatter at the light terminator and cool grazing
          // highlights on woven fabric facing the consultation window.
          float wrap=max(0.,1.-abs(facing)*1.7);
          outgoingLight+=diffuseColor.rgb*skinWeightMask*wrap*vec3(.25,.12,.075);
          outgoingLight+=vec3(.060,.078,.094)*edge*edge*max(0.,facing)
            *(1.-.65*skinWeightMask);
          // Reduce bounced light at the soles and along the seat contact.
          float seat=1.-smoothstep(.0,.135,abs(pt.y-.46));
          outgoingLight*=mix(.60,1.,smoothstep(.0,.13,pt.y))
            *(1.-.26*seat*max(0.,-n.y));
        }
        #include <opaque_fragment>
      `);
  };
  material.needsUpdate=true;
}
