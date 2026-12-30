import {lazy,Suspense,useRef,useState} from 'react';
import {returns,type Station} from './returnCases';
import type {RoomId} from './roomCatalog';
const Clinic=lazy(()=>import('./WalkableClinic'));
const stations:Station[]=['consult','exam','lab'];
const labels={consult:'Interview',exam:'Examination',lab:'Records'};
type State={seen:string[],picks:Partial<Record<Station,number>>,attempts:number,done:boolean};
const fresh=():State=>({seen:[],picks:{},attempts:0,done:false});
export function ReturnVisit({id,caseId,name,prior}:{id:string;caseId:string;name:string;prior:string}){
 const story=returns[caseId],key='preclinic.return.'+id;
 const dialog=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState(false),[room,visit]=useState<RoomId|null>(null),[chart,setChart]=useState(false);
 const [message,say]=useState(''),[saved,save]=useState(true);
 const [state,set]=useState<State>(()=>{try{return JSON.parse(sessionStorage.getItem(key)||'null')||fresh()}catch{return fresh()}});
 if(!story)return null;
 function update(next:State){
   set(next);
   try{sessionStorage.setItem(key,JSON.stringify(next));save(true)}catch{save(false)}
 }
 const {seen,picks,attempts,done}=state;
 const ready=stations.every(s=>picks[s]!=null);
 const records=stations.flatMap(s=>story[s].map(([label,text],i)=>({s,i,label,text}))).filter(r=>seen.includes(r.s+r.i));
 const wrong=stations.filter(s=>!story[s][picks[s]??-1]?.[2]);
 const close=()=>{dialog.current?.close();setActive(false);visit(null);setChart(false);say('')};
 function submit(index:number){
   const [,feedback,correct]=story.plans[index];
   const success=!!correct&&!wrong.length;
   const revised={...picks};
   if(correct) for(const s of wrong) delete revised[s];
   update({...state,picks:revised,attempts:attempts+1,done:success});
   say(!correct?feedback:wrong.length?'Your plan fits. I unpinned the weaker evidence so the map can guide you back. Recheck '+wrong.map(s=>labels[s]).join(' and ')+'.':feedback);
 }
 return <section className="return-offer">
  <strong>Return visit · One week later</strong><p>“{story.opening}”</p>
  <button className="primary" onClick={()=>{setActive(true);dialog.current?.showModal()}}>{done?'Review return visit':seen.length?'Resume return visit':'Start return visit'}</button>
  <small style={{display:"block",marginTop:8}}>Optional practice · Progress saved in this tab · Original score unchanged</small>
  <dialog ref={dialog} className="return-dialog" aria-label="Return visit" onCancel={e=>{e.preventDefault();if(room){visit(null);setChart(false)}else close()}}>
   {active && <><div className="return-top"><strong>{name} · Visit 2</strong><span>{Object.keys(picks).length}/3 clues</span><button className="secondary" onClick={close}>Back to debrief</button></div>
   <Suspense fallback={<p>Opening clinic…</p>}><Clinic encounterId={id+'.return'} patient={name} returnVisit guided
     progress={{interview:picks.consult!=null,exam:picks.exam!=null,tests:picks.lab!=null,plan:done}}
     onTask={s=>{visit(s);setChart(false);say('')}} onBack={()=>{visit(null);setChart(false)}} onChart={()=>setChart(true)} chartOpen={chart} toolOpen={!!room}>
    <div className="return-work">
     <strong>One week later · {name}</strong><p>“{story.opening}”</p>
     {chart&&prior&&<p>First visit · {prior}</p>}
     {done?<><h2>Handoff complete</h2><p>{story.plans.find(p=>p[2])?.[1]}</p><p>{seen.length} checks · {attempts} handoff attempts. Your original score is unchanged.</p></>:null}
     {!chart&&room&&room!=='plan'&&!done&&<>
      <h2>{labels[room]}</h2><p>Investigate, then pin the strongest clue. Try to solve the case in six checks. Extra checks are always available.</p>
      {story[room].map(([label,text],i)=>seen.includes(room+i)?<div className="return-finding" key={i}><strong>{label}</strong><p>{text}</p>
       <button className="secondary" aria-pressed={picks[room]===i} onClick={()=>update({...state,picks:{...picks,[room]:i}})}>{picks[room]===i?'✓ Pinned':picks[room]!=null?'Replace pinned clue':'Pin this clue'}</button></div>:
       <button key={i} className="secondary" onClick={()=>update({...state,seen:[...seen,room+i]})}>{label}</button>)}
      <p role="status">{seen.length} checks used · {picks[room]!=null?'Clue saved. Leave the monitor to continue.':'Choose one clue for your handoff.'}</p>
     </>}
     {(chart||room==='plan'||done)&&<><h2>{chart?'Visit record':'Your evidence'}</h2>
      {stations.map(s=><div key={s} className="return-finding"><strong>{labels[s]}</strong>
       {picks[s]==null&&<p>No clue pinned yet.</p>}
       {records.filter(r=>r.s===s&&(chart||picks[s]===r.i)).map(r=><p key={r.i}>{picks[s]===r.i?'✓ ':''}{r.text}</p>)}</div>)}
      {!chart&&!done&&(ready?<><h2>What changes your plan?</h2>{story.plans.map(([label],i)=><button className="secondary" key={i} onClick={()=>submit(i)}>{label}</button>)}</>:<p>Visit each missing station and pin one finding before handoff.</p>)}<p role="status">{message}</p>
     </>}
     {!saved&&<p>Browser storage unavailable. Keep this visit open.</p>}
     {done&&<><button className="primary" onClick={close}>Finish visit</button><button className="secondary" onClick={()=>{update(fresh());say('');visit(null);setChart(false)}}>Replay return visit</button></>}
    </div>
   </Clinic></Suspense></>}
  </dialog>
 </section>
}
