import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clinicSurface } from './clinicSurfaces';
import type { ClinicFootprint } from './clinicArchitecture';

export function makeConsultationSuite(oak: T.Material, textile: T.Texture, textures: T.Texture[], onTextureReady: () => void) {
  const group = new T.Group();
  group.name = 'Consultation suite';
  const footprints: ClinicFootprint[] = [];
  const material = (color: number, roughness = .75, metalness = 0) =>
    new T.MeshStandardMaterial({color, roughness, metalness});
  const plaster = material(0xd2d0c5);
  const bronze = material(0x4b4337,.39,.6);
  const upholstery = new T.MeshStandardMaterial({
    color:0x748a7c, roughness:.91, bumpMap:textile, bumpScale:.009,
  });
  const welt = material(0x354b43,.89);
  const stone = material(0xd7d4cc,.39);
  const gasket = material(0x252b29,.88);
  const acousticPlaster = material(0xc7c5ba,.95);
  const vinyl = clinicSurface('vinyl');
  vinyl.repeat.set(3.14,4.82);
  textures.push(vinyl);
  const linoleum = new T.MeshStandardMaterial({color:0xc4c1b9,map:vinyl,roughness:.64});
  const diffuser = new T.MeshBasicMaterial({color:0xf6e8d5});
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  function add(geometry: T.BufferGeometry, finish: T.Material, x: number, y: number, z: number,
    rx = 0, ry = 0, rz = 0) {
    geometry.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
    const batch = batches.get(finish) ?? [];
    batch.push(geometry.index ? geometry.toNonIndexed() : geometry);
    if (geometry.index) geometry.dispose();
    batches.set(finish,batch);
  }
  function block(finish: T.Material, w: number, h: number, d: number,
    x: number, y: number, z: number, radius = .008, lean = 0) {
    add(new RoundedBoxGeometry(w,h,d,2,Math.min(radius,w*.45,h*.45,d*.45)),
      finish,x,y,z,0,0,lean);
  }
  function tube(finish: T.Material, radius: number, points: [number,number,number][]) {
    const curve = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)));
    add(new T.TubeGeometry(curve,22,radius,8),finish,0,0,0);
  }

  // Replace the west wall with a punched opening. The other half of this
  // wall still encloses the diagnostics lab.
  const shell = (bottom: number, top: number, north: number, south: number) =>
    block(plaster,.20,top-bottom,south-north,-7.50,(bottom+top)/2,(north+south)/2);
  shell(0,3,-8.04,1.09);
  shell(0,3,4.91,8.04);
  shell(0,.87,1.09,4.91);
  shell(2.61,3,1.09,4.91);
  block(stone,.59,.074,3.90,-7.46,.86,3);
  block(bronze,.27,.071,3.84,-7.50,2.595,3);
  for (const z of [1.12,2.37,3.63,4.88]) block(bronze,.27,1.72,.046,-7.50,1.73,z);
  block(bronze,.18,.033,3.78,-7.54,1.15,3);
  for (const z of [1.18,2.31,2.43,3.57,3.69,4.82]) {
    block(gasket,.015,1.51,.018,-7.39,1.88,z);
  }
  block(gasket,.016,.019,3.65,-7.39,2.55,3);
  block(gasket,.016,.018,3.65,-7.39,1.18,3);

  // Planting immediately beyond the glazing has parallax against the
  // retaining wall and the tree canopy further out.
  const gravel = material(0x8c8c70);
  const concrete = material(0xb0aa92);
  const greens = [0x475d35,0x718249,0x929b55,0x4d7250].map(color =>
    new T.MeshStandardMaterial({color,roughness:.88,emissive:color,emissiveIntensity:.26}));
  const garden = new T.TextureLoader().load(
    new URL('./assets/consultation-garden.webp',import.meta.url).href,onTextureReady);
  garden.colorSpace = T.SRGBColorSpace;
  garden.anisotropy = 4;
  garden.wrapS = T.MirroredRepeatWrapping;
  garden.repeat.x = 2;
  garden.offset.x = -.5;
  textures.push(garden);
  const backdrop = new T.Mesh(new T.PlaneGeometry(34,8.5),
    new T.MeshBasicMaterial({map:garden,color:new T.Color(0xf3fbff).multiplyScalar(1.34),toneMapped:false}));
  backdrop.position.set(-13.85,3.36,3);
  backdrop.rotation.y = Math.PI/2;
  group.add(backdrop);
  block(gravel,6.5,.16,10,-10.7,-.08,3);
  block(concrete,.26,1.02,9,-10.46,.51,3);
  block(stone,.33,.075,9,-10.46,1.04,3);
  for (let i=0; i<29; i++) {
    const z = -.7+i*.26;
    const x = -8.90+Math.sin(i*2.4)*.32;
    for (let stem=0; stem<5; stem++) {
      const leaf = new T.SphereGeometry(1,7,4).scale(.052,.40+.12*Math.sin(i),.034);
      add(leaf,greens[(i+stem)%4],x+stem*.075,.46,z+(stem-2)*.08, (stem-2)*.24,0,.32*Math.cos(i));
    }
  }

  // The lower ceiling over the seating bay creates a distinct enclosure
  // within the suite. A recessed lens lights that bay and the work surface.
  block(welt,2.65,.11,4.74,-6.02,2.953,3.05,.055);
  block(acousticPlaster,2.61,.09,4.69,-6.02,2.884,3.05,.043);
  for (const z of [.74,5.36]) block(oak,2.53,.045,.054,-6.02,2.855,z);
  for (const x of [-7.27,-4.77]) block(oak,.055,.045,4.67,x,2.855,3.05);
  for (const x of [-6.78,-5.10]) {
    block(bronze,.074,.02,4.30,x,2.829,3.05);
    block(diffuser,.047,.006,4.23,x,2.817,3.05);
  }
  add(new T.PlaneGeometry(3.14,4.82),linoleum,-5.80,.020,3.04,-Math.PI/2);
  block(bronze,3.12,.008,.018,-5.80,.022,5.45);
  block(bronze,.017,.008,4.82,-4.23,.021,3.04);
  // The visible ceiling line fills faces and the writing surface from above.
  const wash = new T.PointLight(0xfff0dd,8.2,4.5,2);
  wash.position.set(-5.10,2.29,3.73);
  group.add(wash);

  // Upholstered patient chair on a continuous, low metal sled.
  for (const z of [2.19,2.81]) {
    tube(bronze,.019,[[-5.76,.45,z],[-5.68,.07,z],[-5.76,.026,z],
      [-6.45,.026,z],[-6.52,.18,z],[-6.40,.65,z],[-6.30,.66,z],[-5.76,.66,z]]);
    block(oak,.61,.046,.078,-6.05,.675,z,.022);
  }
  block(welt,.64,.055,.61,-6.13,.407,2.50,.026);
  block(upholstery,.65,.128,.65,-6.10,.49,2.50,.061);
  block(welt,.12,.64,.67,-6.43,.81,2.50,.055,.14);
  block(upholstery,.16,.61,.655,-6.36,.81,2.50,.074,.14);
  footprints.push({x:-6.10,z:2.50,w:.86,d:.75});

  // Low patient-side table with a weighted base and a reachable top.
  add(new T.CylinderGeometry(.22,.24,.038,40),bronze,-6.35,.031,3.55);
  add(new T.CylinderGeometry(.027,.042,.40,20),bronze,-6.35,.24,3.55);
  add(new T.CylinderGeometry(.305,.296,.045,48),stone,-6.35,.45,3.55);
  const paper = material(0xe5dfcf);
  block(welt,.20,.074,.12,-6.40,.508,3.54,.012);
  block(paper,.075,.023,.066,-6.40,.552,3.54,.008);
  footprints.push({x:-6.35,z:3.55,w:.61,d:.61});

  // A rounded visitor edge, inset gables and modesty panel give the desk a
  // recognizable operator side and keep the monitor on the existing station.
  block(welt,1.90,.046,.86,-5,.731,4.65,.021);
  block(oak,1.92,.042,.88,-5,.774,4.65,.020);
  for (const x of [-5.78,-4.22]) {
    block(bronze,.047,.690,.68,x,.365,4.69,.021);
    block(welt,.059,.038,.68,x,.030,4.69,.017);
  }
  block(oak,1.49,.49,.033,-5,.454,4.99,.015);
  footprints.push({x:-5,z:4.65,w:1.92,d:.88});

  for (const [finish, parts] of batches) {
    const geometry = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    if (!geometry) continue;
    const mesh = new T.Mesh(geometry,finish);
    mesh.castShadow = finish === plaster || finish === upholstery || finish === welt || finish === oak || finish === bronze;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return {group,footprints};
}
