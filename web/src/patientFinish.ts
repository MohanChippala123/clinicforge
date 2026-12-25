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
