import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { ClinicFootprint } from './clinicArchitecture';

type Point = [number, number, number];

export function makeServiceRooms(textures: T.Texture[], wood: T.MeshStandardMaterial) {
  const group = new T.Group();
  group.name = 'Examination, diagnostics and planning fit-out';
  const footprints: ClinicFootprint[] = [];
  const surfaces = new Map<T.Material, T.BufferGeometry[]>();
  const material = (color: number, roughness: number, metalness = 0) =>
    new T.MeshStandardMaterial({color,roughness,metalness});
  const powder = material(0xe3e5df,.44);
  const quartz = material(0xeeeae0,.34);
  const edge = material(0x496469,.72);
  const steel = material(0xb5babe,.35,.65);
  const dark = material(0x252e32,.65);
  const teal = material(0x789998,.71);
  const coastal = material(0xa0b7b8,.7);
  const woven = material(0xb6aea1,.93);
  const lightFace = new T.MeshBasicMaterial({color:0xeaf7ff,toneMapped:false});

  function piece(finish: T.Material, size: Point, at: Point, round = 0) {
    // Identical UV, normal and position attributes allow the stationary
    // fittings to render in one draw call per material.
    const geom = round
      ? new RoundedBoxGeometry(...size,2,Math.min(round,Math.min(...size)/2))
      : new T.BoxGeometry(...size).toNonIndexed();
    geom.translate(...at);
    const parts = surfaces.get(finish) ?? [];
    parts.push(geom);
    surfaces.set(finish,parts);
  }
  function sign(title: string, subtitle: string, color: string, width: number, at: Point, yaw: number) {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 192;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = color;
    context.fillRect(0,0,640,192);
    context.fillStyle = '#d4b780';
    context.fillRect(33,34,4,124);
    context.fillStyle = '#fbf6ee';
    context.font = '600 44px system-ui';
    context.fillText(title,59,92,546);
    context.fillStyle = '#d2ddd7';
    context.font = '400 25px system-ui';
    context.fillText(subtitle,60,135,545);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    textures.push(map);
    const plate = new T.Mesh(new T.PlaneGeometry(width,width*.30),
      new T.MeshBasicMaterial({map,toneMapped:false}));
    plate.position.set(...at);
    plate.rotation.y = yaw;
    group.add(plate);
  }
  function light(color: number, intensity:number, target:Point, origin:Point, distance:number, angle:number) {
    const spot = new T.SpotLight(color,intensity,distance,angle,.62,2);
    spot.position.set(...origin);
    spot.target.position.set(...target);
    group.add(spot,spot.target);
  }

  // Examination: the rear bay now has sealed wall panels, laminated upper
  // storage and a utility rail above the clean-supply worktop. Fixings are
  // mounted all the way back so the route around the couch stays open.
  const examRear = 7.822;
  piece(edge,[4.68,2.24,.065],[4.91,1.277,examRear]);
  for (const x of [3.15,4.32,5.49,6.66]) {
    piece(coastal,[1.159,2.215,.042],[x,1.278,examRear-.045],.008);
  }
  piece(dark,[4.62,.108,.079],[4.91,.158,examRear-.050]);
  piece(steel,[4.45,.052,.071],[4.89,1.316,examRear-.092],.009);
  for (const x of [3.08,4.25,5.42,6.59]) {
    piece(edge,[.071,.053,.070],[x,1.316,examRear-.132],.010);
  }
  // Cabinet recess at the trolley end, with a work light under the bridge.
  piece(dark,[2.49,.45,.315],[5.77,2.08,7.667],.021);
  for (const x of [4.948,5.77,6.592]) {
    piece(wood,[.809,.429,.050],[x,2.083,7.490],.011);
    piece(steel,[.167,.023,.032],[x,1.937,7.456],.010);
  }
  piece(casingMaterial(),[2.32,.031,.058],[5.77,1.84,7.529],.010);
  piece(lightFace,[2.23,.009,.036],[5.77,1.823,7.524],.004);
  sign('Examination bay','Clean supplies', '#2c4a4a',1.36,[3.39,2.124,7.749],Math.PI);
  // Oversized wraps over a recessed slot give the wall dispensers a
  // manufactured profile without adding floor obstructions.
  for (const [x,width,height] of [[3.475,.265,.338],[3.955,.210,.27]]) {
    piece(powder,[width,height,.134],[x,1.43,7.668],.035);
    piece(dark,[width*.62,.041,.023],[x,1.345,7.596],.010);
    piece(quartz,[width*.52,.059,.006],[x,1.318,7.584],.002);
  }
  piece(powder,[.422,.185,.122],[6.491,1.555,7.667],.024);
  piece(edge,[.253,.059,.016],[6.491,1.546,7.599],.009);
  // The near and far panels softly wash the patient zone and work counter.
  piece(dark,[1.98,.050,.645],[5.54,2.944,5.33],.025);
  piece(powder,[1.915,.052,.602],[5.54,2.924,5.33],.023);
  piece(lightFace,[1.80,.010,.497],[5.54,2.893,5.33],.006);
  light(0xf7fbff,23,[5.6,.60,4.25],[5.54,2.872,5.33],5.8,.84);
  light(0xfff4e6,8,[6.1,.63,7.17],[5.72,1.805,7.42],2.70,.83);

  // Diagnostics: a distinct instrument bench at the quiet end of the room.
  // A deep blue ceramic washboard and task strip contrast with the bright
  // work surface without altering the existing fixture/results monitor.
  const labX = -4.15;
  const labZ = -7.36;
  const labWidth = 2.14;
  piece(dark,[labWidth-.16,.142,.43],[labX,.079,labZ],.016);
  piece(edge,[labWidth,.719,.60],[labX,.496,labZ],.028);
  piece(quartz,[labWidth+.047,.048,.656],[labX,.876,labZ],.020);
  for(const x of [labX-.703,labX,labX+.703]) {
    piece(powder,[.688,.684,.036],[x,.494,labZ+.303],.015);
    piece(steel,[.171,.027,.047],[x,.755,labZ+.33],.012);
  }
  footprints.push({x:labX,z:labZ,w:labWidth+.047,d:.656});
  piece(edge,[2.50,.835,.067],[labX,1.374,-7.831]);
  for (let i=0;i<4;i++) {
    piece(teal,[.613,.808,.028],[labX-.933+i*.622,1.375,-7.79],.008);
  }
  piece(casingMaterial(),[2.435,.071,.156],[labX,1.806,-7.697],.025);
  piece(lightFace,[2.268,.010,.085],[labX,1.766,-7.670],.005);
  sign('Diagnostics','Specimen preparation', '#2d4f53',1.41,[labX,2.236,-7.907],0);
  light(0xe4f0ff,12,[labX+.2,.84,-7.16],[labX,1.756,-7.69],3.50,.84);

  // Planning: a modern pinboard assembly with a recessed fabric field,
  // powder-coated edge, document ledge and warmer focused fill.
  const planX = 5.07;
  const planZ = -7.840;
  piece(dark,[3.46,2.16,.038],[planX,1.446,planZ]);
  for (let part=0;part<11;part++) {
    piece(wood,[.304,2.15,.031],[planX-1.558+part*.312,1.447,planZ+.028],.004);
  }
  piece(casingMaterial(),[1.952,1.065,.072],[planX,1.731,planZ+.079],.019);
  piece(woven,[1.885,.997,.016],[planX,1.731,planZ+.119],.006);
  piece(steel,[1.869,.047,.12],[planX,1.248,planZ+.153],.013);
  sign('Care planning','Follow-up and referrals', '#425347',1.58,[planX,1.71,planZ+.130],0);
  light(0xffe8cb,14,[planX,1.42,-7.81],[planX,2.72,-6.82],3.80,.87);

  for (const [finish,parts] of surfaces) {
    const combined = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    if (!combined) continue;
    const mesh = new T.Mesh(combined,finish);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return {group,footprints};

  function casingMaterial() { return dark; }
}
