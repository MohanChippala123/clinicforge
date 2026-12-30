import {useRef,useState} from 'react';
import {queue,startShift,step,visible,type Shift} from './shift';
import './shift.css';
const key='preclinic.shift.v1';
const clock=(m:number)=>'09:'+String(m).padStart(2,'0');
export function ShiftDesk(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [run,set]=useState<Shift>(()=>{try{return JSON.parse(sessionStorage.getItem(key)||'null')||startShift()}catch{return startShift()}});
 const [selected,pick]=useState(-1),[saved,save]=useState(true);
 const files=visible(run),file=files.find(f=>f.id===selected);
 const closed=run.files.filter(f=>f.finish!=null),done=closed.length===4;
 const data=file&&queue[file.id];
 function update(next:Shift){
  set(next);
  try{sessionStorage.setItem(key,JSON.stringify(next));save(true)}catch{save(false)}
 }
 function act(kind:'check'|'send',i:number){
  const next=step(run,selected,kind,i);
  update(next);
  if(next.files.find(f=>f.id===selected)?.finish){
   pick(-1);
   dialog.current?.scrollTo(0,0);
  }
 }
 return <>
  <button className="secondary" onClick={()=>{dialog.current?.showModal();dialog.current?.scrollTo(0,0)}}>{done?'Shift review':run.minute?'Resume shift':'Start shift'}</button>
  <dialog className="shift-desk" ref={dialog} aria-label="Morning shift">
   <header><div><small>PreClinic / Coordination</small><h2>Morning shift</h2></div><strong>{clock(run.minute)}{run.minute>=3&&!run.files[3].finish&&<small className="shift-alert">Due 09:08</small>}</strong><button className="quiet" onClick={()=>dialog.current?.close()}>{done?'Close':'Save & exit'}</button></header>
   <div className="shift-body">
    {done?<><h2>Shift complete</h2><p>{closed.filter(f=>(f.finish ?? Infinity)<=f.due).length} of 4 on time · {closed.filter(f=>!f.errors).length} accepted first try · {run.minute} minutes</p>
     {closed.slice().sort((a,b)=>a.finish!-b.finish!).map(f=><article key={f.id}><strong>{queue[f.id].name} · {clock(f.finish!)}</strong> · {(f.finish ?? Infinity)<=f.due?'On time':'Late by '+(f.finish!-f.due)+' min'}<p>{queue[f.id].versions[f.version].plan}</p><p>{f.feedback}</p></article>)}
     <button className="primary" onClick={()=>{update(startShift());pick(-1);dialog.current?.scrollTo(0,0)}}>New shift</button></>:<>
    <p>Check two independent sources and send a handoff before each desk closes. Each new check or submission costs one simulated minute. Reading and switching are free.</p>
    <div role="status">{closed.length}/4 handed off · {run.minute<3?'Another file arrives at 09:03.':!run.files[3].finish?'New at 09:03 · '+queue[run.files[3].id].name+' due by 09:08':'All files received.'}</div>
    <div className="shift-grid"><div className="shift-list">{files.map(f=><button key={f.id} data-person={f.id} aria-pressed={selected===f.id} onClick={()=>pick(f.id)}>
     <i aria-hidden="true"/><span><strong>{queue[f.id].name}</strong><small>{f.finish?'✓ Sent '+clock(f.finish):clock(f.due)+' · '+(run.minute>=f.due?'Overdue':(f.due-run.minute)+' min left')}</small></span>
    </button>)}</div>
    <section>{file&&data?<><h2>{data.task}</h2><p>{data.message}</p><small>{data.window} at {clock(file.due)}</small>
     {file.order.map(i=>file.seen.includes(i)?<article key={i}><strong>{data.sources[i]}</strong><p>{i===2?data.common:data.versions[file.version].facts[i]}</p></article>:!file.finish&&<button key={i} className="secondary" onClick={()=>act('check',i)}>{data.sources[i]} · 1 min</button>)}
     {file.feedback&&<p role="status">{file.feedback}</p>}
     {!file.finish&&file.seen.length>=2&&<><h3>Send handoff · 1 min</h3>{data.versions.map((v,i)=><button key={i} className="secondary" onClick={()=>act('send',i)}>{v.plan}</button>)}</>}
    </>:<><h2>{closed.length?'Choose the next file':'Who needs you first?'}</h2><p>Compare the closing times. A late handoff still needs to be finished. You can reopen any sent file to review it.</p></>}</section></div>
    </>}
    <small>{saved?'Practice only · Saved in this tab · No effect on course scores':'Storage unavailable · Keep this page open'}</small>
   </div>
  </dialog>
 </>;
}
