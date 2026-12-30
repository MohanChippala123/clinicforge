import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// The couch hinges 18 cm behind its origin. Follow the two cushion surfaces
// independently and turn the paper down over the rolled foot edge.
function examLinen() {
  const pieces:T.BufferGeometry[]=[];
  function add(g:T.BufferGeometry, tint:number, shade:(x:number,y:number,z:number)=>number){
    const p=g.attributes.position, rgb=new T.Color(tint), colors=[];
    for(let i=0;i<p.count;i++){
      const f=shade(p.getX(i),p.getY(i),p.getZ(i));
      colors.push(rgb.r*f,rgb.g*f,rgb.b*f);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    pieces.push(g.index?g.toNonIndexed():g);
  }
  const paper=new T.PlaneGeometry(1,1,48,16);
  const p=paper.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)+.5,z=-p.getY(i)*.53;
    const x=Math.min(.772,-.946+1.84*u);
    const fall=Math.max(0,1.84*u-1.718);
    const y=Math.max(.648,.551-.535*x)-fall-.022*T.MathUtils.smoothstep(x,.70,.772);
    const fold=.0016*Math.sin(39*x+8*z)+.0012*Math.sin(95*x-12*z);
    p.setXYZ(i,x+fall*.06,y+fold+.004*Math.pow(z/.265,8),z);
  }
  paper.computeVertexNormals();
  add(paper,0xd8d9d3,(x,_,z)=>{
    const edge=Math.max(0,Math.abs(x+.73)-.145,Math.abs(z)-.26);
    return (.62+.025*Math.sin(x*95+z*5))*(1-.76*Math.exp(-edge*32));
  });
  const incline=-Math.atan(.535);
  const pillow=new RoundedBoxGeometry(.34,.089,.57,4,.044);
  const v=pillow.attributes.position;
  for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i),z=v.getZ(i);
    const crown=(1-(x/.17)**2)*(1-(z/.285)**2);
    v.setY(i,y+Math.max(0,y)*(.65*crown-.17*Math.exp(-z*z/.005)));
  }
  // Smooth the cover across the original triangle and UV seams.
  pillow.deleteAttribute('normal');
  pillow.deleteAttribute('uv');
  const cover=mergeVertices(pillow);
  cover.computeVertexNormals();
  cover.setAttribute('uv',new T.BufferAttribute(new Float32Array(cover.attributes.position.count*2),2));
  cover.rotateZ(incline).translate(-.706,.984,0);
  add(cover,0x477e80,(_,y)=>.68+.32*T.MathUtils.smoothstep(y,.86,1.04));
  const seam=new T.CurvePath<T.Vector3>();
  const corners=[[-.13,-.25],[.13,-.25],[.13,.25],[-.13,.25]];
  const path=corners.map(([x,z])=>new T.Vector3(x,0,z));
  for(let i=0;i<4;i++){
    const a=path[i],b=path[(i+1)%4],c=path[(i+2)%4];
    const edge=b.clone().sub(a).normalize(), next=c.clone().sub(b).normalize();
    const normal=new T.Vector3(edge.z,0,-edge.x).multiplyScalar(.034);
    const end=b.clone().add(normal);
    seam.add(new T.LineCurve3(a.clone().add(normal),end));
    const bend=new T.Vector3(next.z,0,-next.x).multiplyScalar(.034);
    seam.add(new T.QuadraticBezierCurve3(end,end.clone().add(bend),b.clone().add(bend)));
  }
  const piping=new T.TubeGeometry(seam,88,.0035,5,true);
  piping.rotateZ(incline).translate(-.706,.984,0);
  add(piping,0x375e5d,()=>1);
  // Clean supply caddy seated in the top tray. Reuse the linen batch.
  function supply(g:T.BufferGeometry,x:number,y:number,z:number,color:number){
    g.translate(x-5.65,y,z-4.48);
    add(g,color,(_,height)=>.4+.38*T.MathUtils.smoothstep(height,.79,1.03));
  }
  for(const [i,x] of [6.61,6.755,6.90].entries()){
    const z=5.99-.026*i;
    supply(new T.CylinderGeometry(.048,.051,.174,20),x,.865,z,0xb1c9c9);
    supply(new T.CylinderGeometry(.051,.051,.088,20),x,.881,z,0xe8e7db);
    supply(new T.CylinderGeometry(.052,.052,.019,20),x,.908,z,[0x1d6f71,0x8f674e,0x4b7186][i]);
    supply(new T.CylinderGeometry(.027,.048,.036,20),x,.97,z,0xa5c1c0);
    supply(new T.CylinderGeometry(.026,.026,.034,20),x,1.005,z,0x34494e);
  }
  for(let j=0;j<3;j++){
    supply(new RoundedBoxGeometry(.255,.045,.188,2,.017).rotateY(.035*j),6.71,.801+j*.046,5.72,0x90b3b4);
  }
  const mesh=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({
    roughness:.83,vertexColors:true,side:T.DoubleSide
  }));
  mesh.position.set(5.65,0,4.48);
  mesh.name='Exam paper and upholstered headrest';
  return mesh;
}

// Folded leaf pairs grow from curved stems. Static vertex colour carries
// canopy shade and translucent tips without alpha cards or per-frame wind.
function windowPlanting(){
  let seed=337;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const positions:number[]=[],colors:number[]=[],indices:number[]=[];
  const palette=[0x34533d,0x507049,0x607c4d,0x75915b,0x435e3e].map(n=>new T.Color(n));
  const vertex=(point:T.Vector3,color:T.Color,light:number)=>{
    positions.push(point.x,point.y,point.z);
    colors.push(color.r*light,color.g*light,color.b*light);
  };
  for(let i=0;i<86;i++){
    const z=-.25+i*.078+random()*.05;
    const base=new T.Vector3(-7.87-random()*.29,.54,z);
    const height=.48+.38*random()+.13*Math.sin(z*4);
    const lean=(random()-.5)*.48;
    const stem=(t:number)=>base.clone().add(new T.Vector3(-.12*t,height*t,lean*t*t));
    const hue=palette[i%palette.length];
    for(let j=0;j<8;j++){
      const t=j/8, a=stem(t), b=stem(t+.125);
      const n=positions.length/3;
      for(const point of [a,b]){
        vertex(point,hue,.46);vertex(point.clone().addScalar(.004),hue,.7);
      }
      indices.push(n,n+1,n+2,n+1,n+3,n+2);
      const angle=i*2.4+j*2.72;
      const direction=new T.Vector3(Math.cos(angle),0,Math.sin(angle));
      const across=new T.Vector3(-direction.z,.3,direction.x);
      const length=.11+random()*.13, width=.035+random()*.035;
      const first=positions.length/3;
      for(let k=0;k<=5;k++){
        const u=k/5;
        const mid=b.clone().addScaledVector(direction,length*u);
        mid.y+=length*(.54*u+.16*Math.sin(u*Math.PI));
        const w=width*Math.sin(Math.PI*u)**.76;
        for(const s of [-1,0,1]){
          const pt=mid.clone().addScaledVector(across,w*s);
          pt.y-=Math.abs(s)*w*.29;
          vertex(pt,hue,(.55+t*.53+u*.23)*(s===0?1.15:1));
        }
        if(k>0)for(let side=0;side<2;side++){
          const q=first+(k-1)*3+side;
          indices.push(q,q+1,q+3,q+1,q+4,q+3);
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  const foliage=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}));
  foliage.name='Consultation window planting';
  return foliage;
}

export function roomAccents(group:T.Group){
  group.add(examLinen(),windowPlanting());
}
