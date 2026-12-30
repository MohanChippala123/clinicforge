import { addWorkstations } from './workstations';
import { roomAccents } from './roomAccents';
import { consultDetails } from './consultDetails';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// One decal atlas, with separate batches so the rooms can render independently.
export function clinicProps(plant:T.Group) {
  const group=new T.Group();
  group.add(plant);
  consultDetails(group);
  roomAccents(group);
  addWorkstations(group);
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d');
  if(!ctx)return group;
  const atlas=new T.CanvasTexture(canvas);
  atlas.colorSpace=T.SRGBColorSpace;
  atlas.anisotropy=8;
  const printed=new T.MeshStandardMaterial({map:atlas,roughness:.73});
  const batches=new Map<string,T.BufferGeometry[]>();
  function place(room:string,geo:T.BufferGeometry,slot:number,x:number,y:number,z:number,angle=0){
    const uv=geo.getAttribute('uv');
    for(let i=0;i<uv.count;i++){
      uv.setXY(i,(slot%4*256+4+248*uv.getX(i))/1024,
        1-(Math.floor(slot/4)*256+252-248*uv.getY(i))/1024);
    }
    geo.rotateY(angle).translate(x,y,z);
    if(!batches.has(room))batches.set(room,[]);
    batches.get(room)!.push(geo);
  }
  const ink='#123e40',paper='#f5f3e8';
  function tile(n:number,bg:string,paint:()=>void){
    ctx!.save();ctx!.translate(n%4*256,Math.floor(n/4)*256);
    ctx!.fillStyle=bg;ctx!.fillRect(0,0,256,256);paint();ctx!.restore();
  }
  function label(s:string,y:number,size:number,color=ink){
    ctx!.textAlign='center';ctx!.font='bold '+size+'px sans-serif';ctx!.fillStyle=color;ctx!.fillText(s,128,y,222);
  }
  for(const [i,title] of ['GLOVES','HAND HYGIENE','MASKS'].entries()){
    tile(i,paper,()=>{
      ctx.fillStyle=ink;ctx.fillRect(0,0,256,63);
      label('PRECLINIC    /    02',43,24,paper);
      label(title,146,38);label(i===0?'NITRILE   •   M':i===1?'SANITIZER':'DISPOSABLE',203,21);
    });
    place('exam',new T.PlaneGeometry(i===1?.20:.161,i===1?.103:.064),i,[4.21,4.75,5.89][i],i===1?1.821:1.775,[.265,.302,.265][i]);
  }
  tile(3,paper,()=>{
    label('VISION   /   02',26,14);
    for(const [i,line] of ['E','F  P','T  O  Z','L  P  E  D','P  E  C  F  D','E D F C Z P','F E L O P Z D'].entries())
      label(line,[83,125,158,182,201,217,231][i],[56,37,28,22,17,14,11][i],'#192022');
    ctx.fillStyle='#b34a35';ctx.fillRect(35,237,185,4);
  });
  place('exam',new T.BoxGeometry(.397,.59,.015),3,7.314,1.61,1.235,-Math.PI/2);
  // Wrap each sample tube separately so barcodes follow the cylinder.
  tile(4,paper,()=>{
    ctx.fillStyle='#202c32';
    for(let j=11;j<242;j+=5)ctx.fillRect(j,68,1+(j*13%4),110);
    label('PC   042  /  LAB',47,22);label('SAMPLE',222,26);
  });
  for(let i=0;i<6;i++){
    const wrap=new T.CylinderGeometry(.0356,.0356,.087,32,1,true,.08,4.15);
    place('lab',wrap,4,-5.16+.11*i,.941,-3.70,-.16+.21*Math.sin(i*7));
  }
  for(const [i,title] of ['CONSULTATION','EXAMINATION','DIAGNOSTICS','CARE PLANNING'].entries()){
    tile(5+i,ink,()=>{
      ctx.fillStyle='#9ad7bf';ctx.fillRect(0,0,256,13);
      label('0'+(i+1),158,140,paper);label(title,218,24,paper);
    });
    const side=i%2?1:-1;
    place('hall',new T.BoxGeometry(.30,.34,.017),5+i,side*1.546,1.58,i<2?4.66:-1.99,-side*Math.PI/2);
  }
  for(let i=0;i<3;i++){
    tile(9+i,paper,()=>{
      ctx.fillStyle=['#386767','#b4894b','#617b89'][i];ctx.fillRect(0,0,256,47);
      label('0'+(i+1),134,75);label('RECORDS',197,29);
    });
    place('office',new T.PlaneGeometry(.064,.102),9+i,[6.09,6.18,6.36][i],1.18,-5.373);
  }
  // Handles, instrument heads and hanging leads on the diagnostic panel.
  tile(12,'#243737',()=>{});
  tile(13,'#adb9b5',()=>{});
  tile(14,'#316e6c',()=>{});
  for(const [i,z] of [1.95,2.13,2.31].entries()){
    const x=7.207;
    place('exam',new T.CylinderGeometry(.022,.018,.235,18),13,x,1.564,z);
    for(const y of [1.453,1.65,1.676]){
      place('exam',new T.CylinderGeometry(.024,.024,.015,18),12,x,y,z);
    }
    place('exam',new T.CylinderGeometry(.020,.022,.105,18),14,x,1.554,z);
    const head=new T.CylinderGeometry(.042,.036,.05,24).rotateZ(Math.PI/2);
    place('exam',head,12,x,1.718,z);
    if(i===0){
      place('exam',new T.CylinderGeometry(.007,.026,.063,18).rotateZ(Math.PI/2),12,x-.054,1.718,z);
    }else{
      place('exam',new T.CylinderGeometry(.024,.024,.01,20).rotateZ(Math.PI/2),13,x-.027,1.718,z);
      place('exam',new T.CylinderGeometry(.017,.017,.014,20).rotateZ(Math.PI/2),12,x-.032,1.718,z);
    }
    const low=1.006+i*.052;
    const lead=new T.CatmullRomCurve3([
      new T.Vector3(x,1.45,z),new T.Vector3(x-.018,1.25,z-.012),
      new T.Vector3(x+.007,low+.046,z-.006),new T.Vector3(x+.028,low,z+.049),
      new T.Vector3(x+.056,low+.055,z+.092),new T.Vector3(7.30,1.32,z+.074)]);
    place('exam',new T.TubeGeometry(lead,38,.005,7,false),12,0,0,0);
  }
  // Wall-mounted spot-check unit. No readings until the learner takes vitals.
  tile(15,'#0c1d29',()=>{
    ctx.fillStyle='#234452';ctx.fillRect(0,0,256,40);
    label('STANDBY',29,21,'#cae9e8');
    for (const [i,name] of ['SpO₂','Pulse','NIBP'].entries()){
      const y=81+66*i;
      ctx.fillStyle=['#65d7fc','#93e8b6','#ffd39e'][i];
      ctx.textAlign='left';ctx.font='bold 23px sans-serif';ctx.fillText(name,15,y);
      ctx.font='bold 34px monospace';ctx.fillText(i===2?'– / –':'– –',135,y);
      ctx.fillStyle='#274254';ctx.fillRect(15,y+19,225,2);
    }
  });
  place('exam',new T.PlaneGeometry(.455,.284),15,4.31,1.41,4.900,Math.PI);
  function housing(w:number,h:number,d:number,r:number,slot:number,x:number,y:number,z:number){
    const part=new RoundedBoxGeometry(w,h,d,1,r);
    part.clearGroups();
    if (!part.index) part.setIndex(Array.from({length:part.attributes.position.count},(_,i)=>i));
    place('exam',part,slot,x,y,z);
  }
  housing(.055,.36,.15,.012,13,7.31,1.54,3.04);
  housing(.21,.07,.085,.008,12,7.20,1.54,3.04);
  housing(.105,.346,.48,.026,13,7.068,1.55,3.04);
  housing(.022,.307,.438,.01,12,7.011,1.55,3.04);
  place('exam',new T.PlaneGeometry(.331,.262),15,6.998,1.55,3.009,-Math.PI/2);
  for(let i=0;i<3;i++){
    place('exam',new T.CylinderGeometry(.016,.016,.012,16).rotateZ(Math.PI/2),
      i===2?14:13,6.995,1.64-i*.052,3.214);
  }
  for(const side of [-1,1]){
    const z=3.04+.165*side;
    const cable=new T.CatmullRomCurve3([
      new T.Vector3(7.062,1.39,z),new T.Vector3(7.065,1.22,z),
      new T.Vector3(7.10,.97+side*.045,z+.024*side),
      new T.Vector3(7.18,.92+side*.045,z+.06*side),
      new T.Vector3(7.245,1.03,z+.09*side),new T.Vector3(7.27,1.35,z+.09*side)]);
    place('exam',new T.TubeGeometry(cable,24,.006,6,false),12,0,0,0);
    housing(.084,.115,.055,.012,14,7.29,1.385,z+.09*side);
  }
  for(const [name,parts] of batches){
    const geometry=mergeGeometries(parts);
    parts.forEach(part=>part.dispose());
    if(!geometry)continue;
    const mesh=new T.Mesh(geometry,printed);
    mesh.name='Clinical details / '+name;
    group.add(mesh);
  }
  return group;
}

// Reuse the authored plant scan in miniature, grounded on the cabinet.
export function consultationPlant(root:T.Object3D){
  const plant=new T.Group();
  const base=root.getObjectByName('Circle'), leaves=root.getObjectByName('Circle_1');
  if(!(base instanceof T.Mesh) || !(leaves instanceof T.Mesh))return plant;
  const box=new T.Box3().setFromObject(base);
  const anchor=box.getCenter(new T.Vector3());
  anchor.y=box.min.y;
  for(const part of [base,leaves]){
    const copy=new T.Mesh(part.geometry.clone().applyMatrix4(part.matrixWorld).translate(-anchor.x,-anchor.y,-anchor.z),part.material);
    plant.add(copy);
  }
  plant.scale.setScalar(.54);
  plant.position.set(-6.285,.895,.427);
  const contact=new T.RingGeometry(.001,.34,40,8);
  const pos=contact.attributes.position;
  const colors=new Float32Array(pos.count*4);
  for(let j=0;j<pos.count;j++){
    const radius=Math.hypot(pos.getX(j),pos.getY(j));
    colors[4*j+3]=.64*(1-T.MathUtils.smoothstep(radius,.12,.34));
  }
  contact.setAttribute('color',new T.BufferAttribute(colors,4));
  const shade=new T.Mesh(contact,new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false}));
  shade.rotation.x=-Math.PI/2;shade.position.y=.002;
  plant.add(shade);
  return plant;
}
