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
