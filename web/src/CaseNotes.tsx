import {useState} from 'react';
import './caseNotes.css';

export function CaseNotes({id,patient,restore}:{id:string;patient:string;restore:()=>void}) {
  const key='preclinic.notes.'+id;
  const [open,setOpen]=useState(false);
  const [saved,setSaved]=useState(true);
  const [text,setText]=useState(()=>{
    try {return sessionStorage.getItem(key) || '';} catch {return '';}
  });
  const close=()=>{setOpen(false);restore();};
  return <aside className="case-notes" aria-label="Case notes" onKeyDown={event=>{
    if(event.key==='Escape' && open){event.preventDefault();event.stopPropagation();close();}
  }}>
    <button type="button" className="notes-tab" aria-label="Case notes" aria-expanded={open}
      onClick={()=>open?close():setOpen(true)} title="Case notes">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 8h4M3 12h4M3 16h4M10 8h7M10 12h6"/>
      </svg>Notes
    </button>
    {open && <div className="notes-sheet">
      <div><strong>{patient}</strong><button type="button" onClick={close} aria-label="Close notes">×</button></div>
      <textarea aria-label="My case notes" autoFocus value={text} placeholder={'What stood out?\nWhat might explain it?\nWhat should I check next?'}
        onChange={e=>{
          const next=e.target.value;
          setText(next);
          try {if(next) sessionStorage.setItem(key,next);else sessionStorage.removeItem(key);setSaved(true);}
          catch {setSaved(false);}
        }}/>
      <small>{saved?'This tab only · Not graded':'Storage unavailable · Copy before leaving'}</small>
    </div>}
  </aside>;
}
