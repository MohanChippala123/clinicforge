import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// One continuous landscape across three separately framed panels.
function landscape() {
  const canvas=document.createElement('canvas');
  canvas.width=1200;canvas.height=640;
  const c=canvas.getContext('2d')!;
  let seed=31;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const sky=c.createLinearGradient(0,0,0,520);
  sky.addColorStop(0,'#91b6bb');sky.addColorStop(.54,'#f3dfbf');sky.addColorStop(1,'#f9f1d4');
  c.fillStyle=sky;c.fillRect(0,0,1200,640);
  c.fillStyle='#fff7d9';c.beginPath();c.arc(815,148,62,0,Math.PI*2);c.fill();
  ['#b2bcb0','#829e99','#537c7b','#345d5d','#163e42'].forEach((color,i)=>{
    const ridge=(x:number)=>230+72*i+54*Math.sin(.005*x+i*2.2)+27*Math.sin(.012*x+i)+9*Math.sin(.041*x);
    c.fillStyle=color;c.beginPath();c.moveTo(0,640);
    for(let x=0;x<=1200;x+=2)c.lineTo(x,ridge(x)+random()*6);
    c.lineTo(1200,640);c.fill();
    for(let x=0;x<1200 && i>1;x+=1+random()*5){
      const y=ridge(x)+10,h=(i-1)**2*(random()*10+2);
      c.beginPath();c.moveTo(x,y-h);
      for(let j=1;j<9;j++){
        const w=h*j*.016;
        c.lineTo(x+w,y-h+j*h/8);c.lineTo(x+w*.4,y-h+j*h/8);
      }
      c.lineTo(x-h*.13,y);c.fill();
    }
  });
  for(let i=0;i<45000;i++){
    c.fillStyle=random()>.5?'#ffffff19':'#112c3017';
    c.fillRect(random()*1200,random()*640,1.6,1.6);
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}

export function consultDetails(group:T.Group){
  const solids:T.BufferGeometry[]=[],prints:T.BufferGeometry[]=[];
  function block(x:number,y:number,z:number,w:number,h:number,d:number,color:number,r=.002,angle=0){
    const geo=new RoundedBoxGeometry(w,h,d,1,Math.min(r,h*.45,d*.45,w*.45));
    geo.rotateY(angle).translate(x,y,z);
    const rgb=new T.Color(color);
    const colors=new Float32Array(geo.attributes.position.count*3);
    for(let j=0;j<colors.length;j+=3)rgb.toArray(colors,j);
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    solids.push(geo);
  }
  for(let i=0;i<3;i++){
    const x=-5.53+(i-1)*.48;
    block(x,1.72,.207,.444,.694,.052,0x382f26,.004);
    block(x,1.72,.234,.418,.668,.004,0xf7eedb);
    const print=new T.PlaneGeometry(.376,.605);
    const uv=print.attributes.uv;
    for(let j=0;j<uv.count;j++)uv.setX(j,(i+uv.getX(j))/3);
    prints.push(print.translate(x,1.72,.237));
  }
  // Clothbound reference volumes with recessed paper and distinct spines.
  let base=.895;
  for(const [i,color] of [0x274b50,0xb07b4f,0x506859].entries()){
    const x=-4.79+i*.016, angle=[-.08,.06,-.13][i],w=.32-i*.026,h=.044-i*.006;
    for(const y of [base+.002,base+h-.002])block(x,y,.43,w,.004,.218,color,.001,angle);
    block(x,base+h/2,.43,w-.009,h-.008,.205,0xe1d5b8,.002,angle);
    block(x+.105*Math.sin(angle),base+h/2,.43+.105*Math.cos(angle),w,h,.011,color,.005,angle);
    base+=h;
  }
  // Recessed collars and raised pulls on the four cabinet fronts.
  for(const x of [-6.31,-5.755,-5.205,-4.65]){
    for(const sign of [-1,1])block(x+sign*.064,.763,.725,.016,.022,.044,0x515450);
    block(x,.763,.749,.158,.016,.017,0xbcb7a5,.007);
  }
  const trim=new T.Mesh(mergeGeometries(solids),new T.MeshStandardMaterial({vertexColors:true,roughness:.54}));
  const artwork=new T.Mesh(mergeGeometries(prints),new T.MeshStandardMaterial({map:landscape(),roughness:.85}));
  group.add(trim,artwork);
  for(const geo of [...solids,...prints])geo.dispose();
}
