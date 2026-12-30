import type { RefObject } from 'react';
import { clinicRooms, type RoomId } from './roomCatalog';
import './clinicMap.css';

const layout = {
  lab: [-1,-1,'Lab'], plan: [1,-1,'Plan'],
  consult: [-1,1,'Consult'], exam: [1,1,'Exam'],
} as const;

// SVG units are metres in the same X/Z space as the clinic camera.
export function mapPath(x:number,z:number,goal?:RoomId) {
  if (!goal) return '';
  const [side,row]=layout[goal];
  const door=row*3.05;
  if (x*side>1.85 && z*row>0) return '';
  const points=[[x,z]];
  if (Math.abs(x)>1.85) {
    const exit=Math.sign(z)*3.05;
    points.push([Math.sign(x)*2.6,exit],[0,exit]);
  } else if (Math.abs(z-door)>1.1) points.push([0,z]);
  points.push([0,door],[side*3.1,door]);
  return points.map(point=>point.join(',')).join(' ');
}

export function ClinicMap({location,goal,marker,line,ready,jump,hidden}:{
  location:RoomId|'corridor'; goal?:RoomId; marker:RefObject<SVGGElement|null>;
  line:RefObject<SVGPolylineElement|null>; ready:boolean; jump:(room:RoomId)=>void; hidden:boolean;
}) {
  return <nav className="clinic-floorplan" aria-label="Clinic map" hidden={hidden}>
    <svg viewBox="-9 -9 18 18" aria-hidden="true">
      <rect x="-7.55" y="-8" width="15.1" height="16" rx=".32" fill="#23443f"/>
      {clinicRooms.map(({id})=>{
        const [sx,sz]=layout[id];
        return <g key={id} transform={`scale(${sx} ${sz})`}>
          <path d="M1.65 0H7.55V8H1.65Z" fill={id===goal?'#286457':id===location?'#40615b':'#294942'}/>
          <path d="M1.65 1.9V0H7.55V8H1.65V4.16" fill="none" stroke={id===goal?'#91f4c7':'#86a8a0'} strokeWidth=".18" strokeLinejoin="round"/>
          {id===goal && <circle cx="3.1" cy="3.05" r=".61" fill="#b3ffdb" stroke="#102e28" strokeWidth=".23"/>}
        </g>;
      })}
      <polyline ref={line} fill="none" stroke="#adfbd3" strokeWidth=".27" strokeDasharray=".29 .55" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <svg className="clinic-heading" viewBox="-9 -9 18 18" aria-hidden="true">
      <g ref={marker}>
        <path d="M0 0L-1.55 -2.55Q0 -3.32 1.55 -2.55Z" fill="#ffcf7055"/>
        <path d="M0 -1.12L.86 .89L0 .55L-.86 .89Z" fill="#ffcb62" stroke="#0c2722" strokeWidth=".24" strokeLinejoin="round"/>
      </g>
    </svg>
    {clinicRooms.map(({id,name})=>{
      const [sx,sz,label]=layout[id];
      return <button key={id} type="button" disabled={!ready} aria-current={location===id?'location':undefined}
        title={'Go to '+name} aria-label={'Travel to '+name+(goal===id?', next task':'')}
        className={(sx<0?'west':'east')+(sz<0?' north':' south')+(goal===id?' next':'')}
        onClick={()=>jump(id)}><span>{label}</span></button>;
    })}
  </nav>;
}
