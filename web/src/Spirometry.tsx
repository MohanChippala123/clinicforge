import {useState} from 'react';
import './practice.css';

export type TraceReview={keptCough:boolean;coachingRetries:number;comparisonRetries:number};
const lines={
 cough:'M34 146 Q45 113 58 104 L62 104 L64 93 L69 93 L71 86 Q105 52 160 42 T314 36',
 before:'M34 146 Q56 82 104 66 Q160 28 236 24 T314 23',
 after:'M34 146 Q56 65 104 48.4 Q150 23 236 22.6 L314 22.5'
};
type Trace=keyof typeof lines;
function Graph({trace,animate=false}:{trace:Trace;animate?:boolean}){
 return <svg viewBox="0 0 332 175" role="img" aria-label={trace==='cough'?'Interrupted trace. Jordan coughed at 0.45 seconds.':trace==='before'?'Before treatment, 2.50 litres at one second.':'After treatment, 3.05 litres at one second. Before was 2.50 litres.'}>
  <g stroke="#c5d7cf" fill="none">{[18,50,82,114,146].map((y,i)=><path key={i} d={'M34 '+y+'H314'}/>)}<path d="M34 18V146M104 18V146" stroke="#648d80" strokeDasharray="4 3"/></g>
  <g fill="#294d43" fontSize="12"><text x="7" y="20">4 L</text><text x="7" y="86">2 L</text><text x="7" y="148">0 L</text><text x="31" y="164">0</text><text x="95" y="164">1 s</text><text x="294" y="164">4 s</text></g>
  {trace==='after'&&<path d={lines.before} stroke="#62726d" strokeDasharray="5 4" fill="none" strokeWidth="2"/>}
  <path d={lines[trace]} fill="none" stroke={trace==='cough'?'#9d4b21':'#086650'} strokeWidth="3" pathLength="1" className={animate?'trace-sweep':''}/>
 </svg>;
}
export function TraceSummary({review}:{review:TraceReview}){
 return <details className="breath-review"><summary>Review Jordan’s breathing test</summary>
  <p>{review.keptCough?'The supervisor caught the cough in the first second.':'You rejected the interrupted first second.'} The repeat supplied the before reading.</p>
  <Graph trace="after"/><p>Dashed · 2.50 L before. Solid · 3.05 L after. FEV₁ increased by 0.55 L.</p>
  <p>Coaching revisions · {review.coachingRetries} · Comparison revisions · {review.comparisonRetries}</p>
 </details>
}
export function Spirometry({busy,request,guided}:{busy:boolean;request:(r:TraceReview)=>void;guided:boolean}){
 const [step,set]=useState(0),[hint,say]=useState('');
 const [review,record]=useState<TraceReview>({keptCough:false,coachingRetries:0,comparisonRetries:0});
 const trace:Trace=step<=2?'cough':step===3?'before':'after';
 function go(n:number,msg=''){set(n);say(msg)}
 return <div className="breath-lab">
  <strong>Jordan · Breathing test</strong>
  <p>FEV₁ is the volume breathed out in the first second. The vertical line marks one second.</p>
  {step===0?<button type="button" className="secondary" onClick={()=>go(1)}>Start recording</button>:<>
   <Graph key={trace} trace={trace} animate/>
   <div aria-live="polite">{hint&&<p>{hint}</p>}</div>
   {step===1&&<><p>Jordan coughs at 0.45 seconds. {guided?'Check whether that interruption falls inside the measurement window.':''}</p>
    <button type="button" onClick={()=>{record({...review,keptCough:true});go(2,'Supervisor check · The cough interrupted the first second. This FEV₁ cannot be used.')}}>Keep this FEV₁</button>
    <button type="button" onClick={()=>go(2,'Correct. The cough affected the first second. Coach Jordan through a repeat.')}>Reject and repeat</button></>}
   {step===2&&<><p>Jordan asks, “Should I stop at the line?”</p>
    <button type="button" onClick={()=>go(3,'Jordan completes a smooth repeat. FEV₁ is 2.50 L.')}>“Keep blowing past the first second.”</button>
    <button type="button" onClick={()=>{record({...review,coachingRetries:review.coachingRetries+1});say('The line marks a measurement, not the end of the effort. Try again.')}}>“Stop exactly at one second.”</button></>}
   {step===3&&<button type="button" onClick={()=>go(4)}>Compare with the post-bronchodilator trace</button>}
   {step===4&&<><p>Dashed · Before 2.50 L. Solid · After 3.05 L. What changed?</p>
    {['Down 0.55 L','Up 0.55 L','Up 3.05 L'].map((v,i)=><button type="button" key={v} onClick={()=>{if(i===1)go(5,'Correct. 3.05 − 2.50 = 0.55 L. What does that tell you about the symptoms during practice?');else{record({...review,comparisonRetries:review.comparisonRetries+1});say('Subtract the before reading from the after reading. Keep the sign.')}}}>{v}</button>)}</>}
   {step===5&&<button type="button" className="primary" disabled={busy} onClick={()=>request(review)}>Save verified result</button>}
  </>}
  <small>Simulated traces · Simplified quality check, not a complete testing protocol.</small>
 </div>;
}
