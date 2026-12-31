import {lazy,Suspense,useState,useRef} from 'react';
import type {components} from './schema';
const Clinic=lazy(()=>import('./WalkableClinic'));
const stories:Record<string,[string,string,string,string,string]>={
 'fatigue-01':['Manager','Can you cover tomorrow morning?','Take the shift and cancel the appointment','Ask for cover while I confirm another review time','We still need to look for the cause. Let’s agree on a review time that works around your shift.'],
 'breathing-01':['Coach','You looked fine sitting out. Can I put you in tomorrow’s lineup?','Tell the coach I’m cleared because I feel fine now','Tell the coach I’m waiting for the team’s review','Feeling fine at rest doesn’t tell us what happens during play. Wait for the supervisor’s review before deciding.'],
 'sleep-01':['Scheduling desk','There’s a review slot after your shift. Should we keep it?','Decline because I already have the numbers','Keep the slot and ask what the results still leave open','The readings need review. They don’t settle the type on their own. Let’s arrange a visit around your shift.'],
 'energy-02':['Mum','Want me to bring my spare tablets over?','Accept because we have similar symptoms','Decline and arrange my own medication review','Similar symptoms do not mean the same treatment. Don’t share tablets. Bring your results for individual review.']
};
type Encounter=components['schemas']['EncounterState'];
export function PatientView({encounter,name}:{encounter:Encounter;name:string}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [stage,set]=useState<'off'|'walk'|'phone'|'repair'|'finish'>('off');
 const [clear,clarify]=useState(false),[hint,say]=useState('');
 const story=stories[encounter.caseId];
 if(!story)return null;
 const [sender,question,risk,safe,repair]=story;
 const response=encounter.events.find(e=>e.type==='plan_submitted')?.payload.responseId;
 const handoff=encounter.events.find(e=>e.type==='decision_closed')?.payload.resolved;
 const first=encounter.events.find(e=>e.type==='decision_followup'&&!e.payload.stage);
 const selected=encounter.events.find(e=>e.type==='decision_selected'&&first&&e.sequence>first.sequence);
 const explanation=response==='wait'?'Wait for symptoms to become more frequent before arranging review.':response==='reassure'?'No further assessment is needed.':response==='review'?'We should review what remains uncertain and arrange follow-up.':'No follow-up explanation recorded.';
 const understood=clear||(response==='review'&&handoff===true);
 const next=()=>{set('phone');say('')};
 const close=()=>{dialog.current?.close();set('off')};
 return <div className="patient-view">
  <button className="primary" onClick={()=>{clarify(false);say('');set('walk');dialog.current?.showModal()}}>Play as {name.split(' ')[0]}</button>
  <dialog ref={dialog} className="return-dialog" aria-label="Patient perspective" onCancel={e=>{e.preventDefault();close()}}>
   <div className="return-top"><strong>{name} · After the visit</strong><button className="secondary" onClick={close}>Back to debrief</button></div>
   {stage==='walk'?<><Suspense fallback={<p>Opening consultation room…</p>}>
    <Clinic encounterId={encounter.id} patient={name} asPatient onTask={next} onBack={close} onChart={()=>{}} chartOpen={false} toolOpen={false} guided={false}
     progress={{interview:false,exam:false,tests:false,plan:false}}>{null}</Clinic></Suspense>
    <button type="button" className="primary skip-walk" onClick={next}>Continue to corridor</button></>:
    <section className="patient-story">
     {stage==='phone'&&<><small>What I heard at the visit</small><blockquote>{clear?repair:<>{explanation} {String(selected?.payload.text??'')}</>}</blockquote>
      <article><strong>Message from {sender}</strong><p>{question}</p></article>
      <h2>What do you do?</h2>
      {understood&&<button onClick={()=>set('finish')}>{safe}</button>}
      <button onClick={()=>{say('That choice leaves a concern unresolved. Switch back to the clinician and close the gap.');set('repair')}}>{risk}</button>
      <button onClick={()=>{say('The patient asks what to do next. Choose the clearest explanation.');set('repair')}}>Call the clinic for clarification</button>
     </>}
     {stage==='repair'&&<><small>Back in the clinician’s role</small><h2>Clarify the plan</h2><p role="status">{hint}</p>
      <button onClick={()=>say('A copy of the results doesn’t answer the patient’s immediate question. Explain the next step.')}>“I’ll send the report so you can check the numbers.”</button>
      <button onClick={()=>{clarify(true);next()}}>“{repair}”</button>
      <button onClick={()=>say('The patient is asking about a decision today. Give them a concrete next step.')}>“We can discuss this at some point in the future.”</button></>}
     {stage==='finish'&&<><small>Patient perspective · Complete</small><h2>{safe}</h2>
      <p>{clear?'Your revised explanation gave the patient a concrete next step.':'Your handoff gave the patient enough information to act.'}</p>
      <blockquote>{clear?repair:explanation}</blockquote><p>This rehearsal leaves your original score unchanged.</p><button onClick={close}>Finish reflection</button></>}
    </section>}
  </dialog>
 </div>;
}
