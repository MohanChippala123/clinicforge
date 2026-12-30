import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../web/node_modules/three/build/three.module.js';
import {HDRLoader} from '../web/node_modules/three/examples/jsm/loaders/HDRLoader.js';
import {interiorProbes} from '../web/src/interiorProbes.ts';
import {prepareClockGlass, skipUnlitShading} from '../web/src/clinicRendering.ts';

test('room probes load only on High, tolerate late arrivals and restore studio lighting', t => {
  const pending = [];
  t.mock.method(HDRLoader.prototype, 'load', (url, done) => pending.push({url,done}));
  const studio = new T.Texture();
  const scene = new T.Scene();
  scene.environment = studio;
  const rooms = interiorProbes(()=>{});
  const desk = new T.Mesh(new T.BoxGeometry(), new T.MeshStandardMaterial());
  desk.position.set(-4,1,-4);
  const shared = desk.clone();
  shared.material = desk.material.clone();
  const other = shared.clone();
  other.position.x = 4;
  scene.add(desk, shared, other);
  scene.updateMatrixWorld();
  rooms.register(scene);
  rooms.setHigh(false);
  assert.equal(pending.length,0);
  rooms.setHigh(true);
  rooms.setHigh(true);
  assert.equal(pending.length,4);
  const lab = new T.DataTexture();
  pending.find(p=>p.url.includes('lab-interior')).done(lab);
  assert.equal(scene.environment,studio);
  assert.equal(shared.material.envMap,null);
  assert.equal(desk.material.envMap,lab);
  assert.equal(desk.material.envMapRotation.y,Math.PI/2);
  rooms.setHigh(false);
  assert.equal(desk.material.envMap,null);
  assert.equal(desk.material.envMapRotation.y,0);
  rooms.setHigh(true);
  assert.equal(desk.material.envMap,lab);
  let released=0;
  lab.addEventListener('dispose',()=>released++);
  rooms.dispose();
  const late = new T.DataTexture();
  late.addEventListener('dispose',()=>released++);
  pending[1].done(late);
  assert.equal(released,2);
});

test('the installed Three shader projects glossy rays and leaves diffuse normals alone',()=>{
  const mesh = new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial());
  skipUnlitShading(mesh,new T.Texture(),new T.Data3DTexture(),new T.Data3DTexture());
  const shader = {uniforms:{},fragmentShader:T.ShaderLib.standard.fragmentShader};
  mesh.material.onBeforeCompile(shader);
  assert.match(shader.fragmentShader,/envMapRotation \* roomReflection\( reflectVec, roughness \)/);
  assert.match(shader.fragmentShader,/envMapRotation \* worldNormal/);
});

test('only zero-thickness clock covers skip the transmission pass',()=>{
  const glass = new T.MeshPhysicalMaterial({name:'wall_clock_glass',transmission:1});
  const mesh = new T.Mesh(new T.BoxGeometry(),glass);
  glass.thickness = .1;
  prepareClockGlass(mesh);
  assert.equal(glass.transmission,1);
  glass.thickness = 0;
  prepareClockGlass(mesh);
  assert.equal(glass.transmission,0);
  assert.equal(glass.transparent,true);
  assert.equal(glass.depthWrite,false);
});
