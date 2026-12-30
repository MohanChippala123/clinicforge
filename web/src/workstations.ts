import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Point = [number,number,number];
const ink=0x233637, enamel=0xd7e2de, steel=0x879b9b, teal=0x277675, brass=0xb78954;

// Static details share one draw per workstation. Bake the small contact
// gradients into vertices so the room lights don't wash out the seams.
export function addWorkstations(group:T.Group) {
  const parts:T.BufferGeometry[]=[];
  function part(g:T.BufferGeometry,color:number,at:Point){
    g.translate(...at);
    g.computeBoundingBox();
    const {min,max}=g.boundingBox!;
    const pos=g.attributes.position, rgb=new T.Color(color);
    const colors=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const shade=.53+.4*(pos.getY(i)-min.y)/Math.max(.001,max.y-min.y);
      colors.set([rgb.r*shade,rgb.g*shade,rgb.b*shade],3*i);
    }
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(g.index?g.toNonIndexed():g);
  }
  function box(color:number,at:Point,size:Point,r=.004,yaw=0){
    part(new RoundedBoxGeometry(...size,1,Math.min(r,Math.min(...size)*.46)).rotateY(yaw),color,at);
  }
  function rod(color:number,a:Point,b:Point,r:number,top=r){
    const start=new T.Vector3(...a),dir=new T.Vector3(...b).sub(start);
    const g=new T.CylinderGeometry(top,r,dir.length(),r>.035?28:12);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize()));
    part(g,color,start.addScaledVector(dir,.5).toArray());
  }
  function batch(name:string){
    const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.55}));
    mesh.name=name; group.add(mesh);
    parts.length=0;
  }

  // Articulated task light, double arms and brass pivot caps.
  const foot:Point=[4.365,.796,-3.82], elbow:Point=[4.275,1.129,-3.82], head:Point=[4.62,1.363,-3.69];
  rod(ink,foot,[4.365,.818,-3.82],.108,.095);
  rod(brass,[4.365,.818,-3.82],[4.365,.845,-3.82],.028);
  for(const dz of [-.012,.012]){
    rod(ink,[4.365,.835,-3.82+dz],[elbow[0],elbow[1],elbow[2]+dz],.007);
    rod(ink,[elbow[0],elbow[1],elbow[2]+dz],[head[0],head[1],head[2]+dz],.007);
  }
  for(const [x,y,z] of [elbow,head]){
    rod(ink,[x,y,z-.021],[x,y,z+.021],.024);
    rod(brass,[x,y,z+.021],[x,y,z+.026],.012);
  }
  rod(ink,head,[4.65,1.288,-3.65],.029,.054);
  rod(0x254f4c,[4.65,1.288,-3.65],[4.683,1.204,-3.606],.054,.118);
  rod(brass,[4.683,1.204,-3.606],[4.685,1.199,-3.603],.119);
  rod(0xffedbb,[4.685,1.199,-3.603],[4.686,1.197,-3.602],.112);
  // Notebook, page edges, fabric binding, elastic closure and pen.
  box(0x315654,[4.595,.807,-3.434],[.227,.023,.272],.007,-.08);
  box(0xe8dabe,[4.599,.812,-3.434],[.221,.015,.265],.003,-.08);
  box(0x36615f,[4.595,.822,-3.434],[.227,.005,.272],.002,-.08);
  box(0xb99b6b,[4.675,.826,-3.427],[.009,.003,.272],.001,-.08);
  rod(ink,[4.749,.803,-3.505],[4.773,.803,-3.37],.006);
  rod(brass,[4.773,.803,-3.37],[4.776,.803,-3.353],.006,.001);
  rod(brass,[4.749,.81,-3.505],[4.757,.81,-3.463],.0018);
  box(0x34494a,[5.51,.798,-3.435],[.238,.005,.236]);
  part(new T.SphereGeometry(1,18,12,0,Math.PI*2,0,Math.PI/2).scale(.035,.034,.061),ink,[5.5,.801,-3.43]);
  box(steel,[5.5,.834,-3.448],[.006,.005,.018]);
  batch('Planning • task lamp and writing set');

  // Bench analyzer, sample drawer, vents and an idle display without results.
  const x=-4.62,z=-7.365;
  box(ink,[x,.936,z],[.715,.07,.465],.022);
  box(enamel,[x,1.161,z],[.76,.42,.49],.035);
  box(0x415b61,[x,1.365,z],[.755,.026,.473],.01);
  box(0xa8c2c0,[x,1.405,z],[.75,.066,.47],.026);
  box(ink,[x-.128,1.157,z+.247],[.358,.285,.028],.012);
  box(0x184c50,[x-.128,1.17,z+.263],[.306,.207,.008]);
  box(0x7fcab9,[x-.128,1.17,z+.268],[.114,.006,.003]);
  box(0x536e74,[x+.191,1.122,z+.248],[.218,.248,.016]);
  box(enamel,[x+.191,1.122,z+.258],[.203,.234,.014]);
  box(ink,[x+.191,1.191,z+.27],[.143,.021,.016]);
  for(let i=0;i<9;i++)box(ink,[x+.379,1.089,z-.155+i*.031],[.006,.142,.011]);
  rod(teal,[x+.201,1.301,z+.24],[x+.201,1.301,z+.259],.022);
  // Two offset rows in a slotted rack under the task strip.
  for(const y of [.914,1.022])box(teal,[-3.71,y,-7.316],[.51,.027,.209]);
  for(const dx of [-.235,.235])box(teal,[-3.71+dx,.97,-7.316],[.023,.119,.2]);
  for(let i=0;i<10;i++){
    const tx=-3.89+i%5*.09,tz=-7.36+Math.floor(i/5)*.088;
    const top=1.174+(i%3)*.009;
    rod(0xc9d9d7,[tx,.927,tz],[tx,top,tz],.026);
    rod(0xf2ede2,[tx,1.049,tz],[tx,1.125,tz],.027);
    rod(i<5?0x6b5882:0x9e4842,[tx,top,tz],[tx,top+.033,tz],.029);
  }
  batch('Diagnostics • analyzer and specimen rack');
}
