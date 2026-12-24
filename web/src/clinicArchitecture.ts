import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export type ClinicFootprint = {x: number; z: number; w: number; d: number};

type ClinicArchitecture = {
  group: T.Group;
  footprints: ClinicFootprint[];
};

function addExamPrivacyScreen(group: T.Group) {
  const trackPath = new T.CurvePath<T.Vector3>();
  const ceiling = 2.74;
  const point = (x: number, z: number) => new T.Vector3(x, ceiling, z);
  trackPath.add(new T.LineCurve3(point(4.52,3.66),point(6.30,3.66)));
  trackPath.add(new T.QuadraticBezierCurve3(point(6.30,3.66),point(7.01,3.66),point(7.01,4.38)));
  trackPath.add(new T.LineCurve3(point(7.01,4.38),point(7.01,7.24)));
  const railMaterial = new T.MeshStandardMaterial({color:0xb1bdbc,metalness:.46,roughness:.42});
  const rail = new T.Mesh(new T.TubeGeometry(trackPath,48,.019,8,false),railMaterial);
  group.add(rail);
  const suspension = new T.CylinderGeometry(.012,.012,.24,10);
  for (const [x,z] of [[4.63,3.66],[6.10,3.66],[7.01,4.66],[7.01,6.32],[7.01,7.20]]) {
    const rod = new T.Mesh(suspension,railMaterial);
    rod.position.set(x,ceiling+.12,z);
    group.add(rod);
  }

  const columns = 64;
  const rows = 20;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    for (let column = 0; column <= columns; column++) {
      const u = column / columns;
      const fold = u * Math.PI * 18;
      const x = 7.01 + Math.sin(fold + v*.43) * (.041 + .017*v) + .011*Math.sin(v*7 + u*4);
      const y = 2.69 - v*2.28 + .025*Math.sin(fold)*v**8;
      const z = 6.39 + .86*u + .011*Math.sin(fold + v*.7);
      positions.push(x,y,z);
      if (row < rows && column < columns) {
        const i = row*(columns+1)+column;
        indices.push(i,i+1,i+columns+1,i+1,i+columns+2,i+columns+1);
      }
    }
  }
  const cloth = new T.BufferGeometry();
  cloth.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  cloth.setIndex(indices);
  cloth.computeVertexNormals();
  const textile = new T.MeshPhysicalMaterial({
    color:0x7e9d9f,roughness:.92,side:T.DoubleSide,sheen:.55,
    sheenColor:0xc0d0cb,sheenRoughness:.8,
  });
  const curtain = new T.Mesh(cloth,textile);
  curtain.receiveShadow = true;
  group.add(curtain);
}

/** Modelled, non-interactive finishes and fixtures for the consultation and corridor. */
export function makeClinicArchitecture(textures: T.Texture[]): ClinicArchitecture {
  const group = new T.Group();
  group.name = 'Corridor and consultation architectural fit-out';
  const footprints: ClinicFootprint[] = [];
  addExamPrivacyScreen(group);
  footprints.push({x:7.01,z:6.82,w:.14,d:.86});
  const cabinets = new Map<T.Material, T.BufferGeometry[]>();
  function block(material: T.Material, size: [number, number, number], at: [number, number, number], radius = .008) {
    const geometry = new RoundedBoxGeometry(...size, 1, Math.min(radius, ...size.map(length => length * .45)));
    geometry.translate(...at);
    const surfaces = cabinets.get(material) ?? [];
    surfaces.push(geometry);
    cabinets.set(material, surfaces);
  }
  function mappedPanel(texture: T.Texture, size: [number, number], at: [number, number, number], yaw = 0) {
    const material = new T.MeshBasicMaterial({map:texture, toneMapped:false});
    const mesh = new T.Mesh(new T.PlaneGeometry(...size),material);
    mesh.position.set(...at);
    mesh.rotation.y = yaw;
    group.add(mesh);
  }
  function paintedSign(
    size: [number, number],
    at: [number, number, number],
    yaw: number,
    draw: (ctx: CanvasRenderingContext2D) => void,
    resolution: [number, number] = [640, 256],
  ) {
    const canvas = document.createElement('canvas');
    [canvas.width,canvas.height] = resolution;
    const context = canvas.getContext('2d');
    if (!context) return;
    draw(context);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    textures.push(map);
    mappedPanel(map,size,at,yaw);
  }

  const casing = new T.MeshStandardMaterial({color:0x384545, roughness:.46, metalness:.20});
  const enamel = new T.MeshStandardMaterial({color:0xb8c4bd, roughness:.78});
  const darkSlot = new T.MeshStandardMaterial({color:0x364943, roughness:.81});
  const brass = new T.MeshStandardMaterial({color:0x9d8865, roughness:.44, metalness:.54});
  const darkOak = new T.MeshStandardMaterial({color:0x785f43, roughness:.67});
  const lightDiffuser = new T.MeshBasicMaterial({color:0xf6e8d5});

  // Soffit breaks and the vent grilles make the corridor ceiling read as
  // assembled construction. These stay above the existing doorway headers.
  for (const z of [-5.05,0,5.05]) {
    block(casing,[2.82,.029,.135],[0,2.962,z]);
    block(enamel,[2.81,.106,.096],[0,2.929,z+.017]);
  }
  for (const z of [-6.02,-1.07,4.11]) {
    block(casing,[.557,.022,.314],[0,2.953,z]);
    for (let blade = 0; blade < 7; blade++) {
      block(enamel,[.502,.017,.018],[0,2.942,z-.118+blade*.039]);
    }
  }
  for (const z of [-3.05,3.05]) {
    // Floor finish changes through the door openings, right underneath the
    // headers. The middle of the hallway remains a smooth walking path.
    for (const side of [-1,1]) {
      block(brass,[.043,.007,2.31],[side*1.40,.025,z]);
      block(enamel,[.37,.006,2.28],[side*1.63,.022,z]);
    }
  }

  const roomSigns = [
    ['01', 'Consultation Suite', -1, 3.05],
    ['02', 'Examination Bay', 1, 3.05],
    ['03', 'Diagnostics Lab', -1, -3.05],
    ['04', 'Care Planning Office', 1, -3.05],
  ] as const;
  for (const [number,name,side,z] of roomSigns) {
    const rotation = -side * Math.PI / 2;
    block(casing,[.091,.326,2.32],[side*1.401,2.795,z]);
    paintedSign([2.28,.294],[side*1.351,2.795,z],rotation,ctx => {
      ctx.fillStyle = side < 0 ? '#263e39' : '#354449';
      ctx.fillRect(0,0,768,112);
      ctx.fillStyle = '#d4b17c';
      ctx.fillRect(0,0,105,112);
      ctx.fillStyle = '#262d28';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 51px system-ui';
      ctx.fillText(number,51,57);
      ctx.fillStyle = '#fbf7ed';
      ctx.textAlign = 'left';
      ctx.font = '600 46px system-ui';
      ctx.fillText(name,141,57,610);
    },[768,112]);
  }

  // A low built-in waiting bench and an inset directory terminate the vista.
  // Give the bench a footprint but keep it behind all station approaches.
  block(darkSlot,[2.16,.35,.46],[0,.205,-7.54],.075);
  block(darkOak,[2.25,.073,.52],[0,.406,-7.54],.032);
  const seatFabric = new T.MeshStandardMaterial({color:0x53746e,roughness:.93});
  for (const x of [-.64,0,.64]) {
    block(seatFabric,[.615,.087,.42],[x,.468,-7.53],.041);
  }
  block(casing,[2.36,1.04,.112],[0,1.99,-7.81]);
  block(brass,[2.39,.015,.114],[0,2.52,-7.8]);
  block(lightDiffuser,[2.21,.013,.029],[0,2.51,-7.734]);
  footprints.push({x:0,z:-7.54,w:2.25,d:.52});
  paintedSign([2.28,.956],[0,1.99,-7.751],0,ctx => {
    ctx.fillStyle = '#28413e';
    ctx.fillRect(0,0,768,320);
    ctx.fillStyle = '#d9ba87';
    ctx.font = '600 22px system-ui';
    ctx.fillText('PRECLINIC',48,55);
    ctx.fillStyle = '#fbf7ed';
    ctx.font = '600 53px system-ui';
    ctx.fillText('Outpatient clinic',45,125);
    ctx.fillStyle = '#7e9a91';
    ctx.fillRect(48,155,672,2);
    ctx.fillStyle = '#f0eadc';
    ctx.font = '500 27px system-ui';
    ctx.fillText('←  Diagnostics lab',48,221);
    ctx.fillText('Care planning  →',430,221);
    ctx.fillStyle = '#cbd6cf';
    ctx.font = '400 21px system-ui';
    ctx.fillText('03',48,266);
    ctx.fillText('04',430,266);
  },[768,320]);
  const destinationLight = new T.PointLight(0xffeed5, 7.0, 3.3, 2);
  destinationLight.position.set(0,2.40,-7.42);
  group.add(destinationLight);

  for (const [material, surfaces] of cabinets) {
    const combined = mergeGeometries(surfaces);
    for (const surface of surfaces) surface.dispose();
    if (!combined) continue;
    const mesh = new T.Mesh(combined,material);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return {group,footprints};
}
