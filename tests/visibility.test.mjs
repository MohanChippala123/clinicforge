import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../web/node_modules/three/build/three.module.js';
import {prepareClinicRendering} from '../web/src/clinicRendering.ts';

function clinic(){
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(52,1,.05,40);
  camera.position.set(0,1.6,3.05);
  const rooms=[[-4,3.05],[4,3.05],[-4,-3.05],[4,-3.05]].map(([x,z])=>{
    const mesh=new T.Mesh(new T.BoxGeometry(.6,.6,.6),new T.MeshBasicMaterial());
    mesh.position.set(x,1.6,z);
    scene.add(mesh);
    return mesh;
  });
  const cull=prepareClinicRendering(scene,new Map());
  cull(camera);
  assert.ok(rooms.every(mesh=>camera.layers.test(mesh.layers)),'shadow pass');
  return {camera,rooms,cull};
}

test('turning through both doorways restores each room, including after a camera switch',()=>{
  const {camera,rooms,cull}=clinic();
  for(const index of [0,1,2,3,0]){
    camera.position.z=rooms[index].position.z;
    camera.lookAt(rooms[index].position);
    cull(camera);
    assert.equal(camera.layers.mask,1 | (1 << (index+1)));
    assert.ok(camera.layers.test(rooms[index].layers));
    const other=camera.clone();
    other.layers.enableAll();
    cull(other);
    assert.equal(other.layers.mask,camera.layers.mask);
  }
});
test('field of view changes and the edge of a doorway keep partially visible objects',()=>{
  const {camera,cull}=clinic();
  camera.rotation.y= Math.PI/4;
  camera.fov=30;camera.updateProjectionMatrix();cull(camera);
  assert.equal(camera.layers.mask & 2,0);
  camera.fov=90;camera.updateProjectionMatrix();cull(camera);
  assert.ok(camera.layers.mask & 2);
});
test('a room behind the camera costs one bounds check regardless of furniture count',()=>{
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(60,1,.05,50);
  camera.position.set(0,1.6,3.05);
  camera.lookAt(4,1.6,3.05);
  for(let i=0;i<80;i++){
    const obj=new T.Mesh(new T.BoxGeometry(.1,.1,.1),new T.MeshBasicMaterial());
    obj.position.set(-3-i/25,1.6,3.05);
    scene.add(obj);
  }
  const cull=prepareClinicRendering(scene,new Map());
  cull(camera);
  const check=T.Frustum.prototype.intersectsBox;
  let calls=0;
  try{
    T.Frustum.prototype.intersectsBox=function(box){calls++;return check.call(this,box)};
    cull(camera);
    assert.equal(calls,1);
    cull(camera);
    assert.equal(calls,1);
    camera.lookAt(-4,1.6,3.05);
    cull(camera);
    assert.equal(calls,82);
  }finally{T.Frustum.prototype.intersectsBox=check}
});
