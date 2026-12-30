// Fictional coordination exercises. Deadlines are administrative, never clinical.
type Case = {
 name:string; task:string; message:string; window:string;
 sources:[string,string,string]; common:string;
 versions:[{facts:[string,string];plan:string;why:string},{facts:[string,string];plan:string;why:string}];
};
export const queue:Case[]=[
 {name:'Alex Morgan',task:'A missing referral',message:'“I’ve been waiting for a call. They say they never got my referral.”',window:'Referral desk closes',
 sources:['Call the receiving desk','Check transmission history','Read the original referral'],
 common:'The clinician signed the referral on Tuesday. A signature alone cannot confirm delivery.',
 versions:[
 {facts:['The receiving desk searched both names. There is no matching entry.','The outgoing queue shows a failed transfer. No delivery receipt exists.'],plan:'Confirm the destination and arrange a tracked resend',why:'The transfer failed before delivery. Get confirmation from the receiving desk.'},
 {facts:['The desk found a matching referral under the previous surname.','The receipt number matches the desk entry. The portal still lists the previous surname.'],plan:'Reconcile the existing entry before starting another referral',why:'A receipt and a matching entry establish delivery. Resending could create two referrals.'}]},
 {name:'Jordan Ellis',task:'A request from the team',message:'“The club wants a letter before training. Can you help me sort it out?”',window:'Team office closes',
 sources:['Read the signed permission','Check the proposed letter','Review the training schedule'],
 common:'The club has a match on Saturday. A deadline does not expand permission.',
 versions:[
 {facts:['Jordan authorized confirmation of attendance only.','The draft includes the interview and test results alongside the visit date.'],plan:'Remove clinical details and route an attendance-only draft for approval',why:'The original draft disclosed more than Jordan authorized.'},
 {facts:['Jordan withdrew permission this morning and requested a personal copy.','The draft is addressed to the club. It has not been sent.'],plan:'Stop the outgoing letter and arrange a private copy for Jordan',why:'The withdrawal applies even to a short attendance letter.'}]},
 {name:'Sam Rivera',task:'Two appointment reminders',message:'“I got two different times. I can only get away from work once.”',window:'Scheduling desk closes',
 sources:['Read the booking notes','Compare appointment IDs','Check the shift rota'],
 common:'Sam works nights and can travel to the clinic once. The rota cannot tell you which bookings are active.',
 versions:[
 {facts:['The scheduler moved the appointment from 08:00 to 10:00.','Both messages carry booking 413. Only the 10:00 revision is active.'],plan:'Confirm the revised time and remove the obsolete reminder',why:'One booking changed time. The earlier notification is stale.'},
 {facts:['The first slot is for sample collection. The second is for a review.','Both bookings are active, with separate identifiers and different departments.'],plan:'Coordinate both services into one trip and confirm the sequence',why:'Cancelling either appointment would lose part of the visit.'}]},
 {name:'Dev Shah',task:'A translation request',message:'“I want to read the instructions in my own language before I leave.”',window:'Interpreter signs off',
 sources:['Check the document version','Ask the language desk','Read the delivery log'],
 common:'The portal shows a delivered message. Delivery cannot tell you whether the document is current or understood.',
 versions:[
 {facts:['The approved translation covers version 2. The team replaced it with version 3.','The interpreter has the updated original, but the translation is still pending.'],plan:'Arrange an interpreter review of the revision and request an updated translation',why:'The translated copy misses the revision. Reading an obsolete copy again would not fix that.'},
 {facts:['The translated copy and original both carry the current version number.','Dev confirmed the language is correct. The document opens as a blank page on the phone.'],plan:'Provide an accessible copy and check understanding with the interpreter',why:'The content is current. The barrier is access to the file.'}]}
];
export type FileState={id:number;version:number;due:number;order:number[];seen:number[];errors:number;finish?:number;feedback?:string};
export type Shift={minute:number;files:FileState[]};
function shuffle(ids:number[]){
 for(let i=ids.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [ids[i],ids[j]]=[ids[j],ids[i]];
 }
 return ids;
}
export function startShift():Shift{
 const deadlines=shuffle([4,11,15]);
 return {minute:0,files:shuffle([0,1,2,3]).map((id,i)=>({id,version:Math.floor(Math.random()*2),due:deadlines[i]??8,order:shuffle([0,1,2]),seen:[],errors:0}))};
}
export function visible(shift:Shift){return shift.files.slice(0,shift.minute>=3?4:3)}
export function step(shift:Shift,id:number,kind:'check'|'send',index:number):Shift{
 const file=visible(shift).find(f=>f.id===id);
 if(!file||file.finish!=null||!Number.isInteger(index)||index<0||index>(kind==='check'?2:1))return shift;
 const next={...file};
 if(kind==='check'){
  if(file.seen.includes(index))return shift;
  next.seen=[...file.seen,index];
 }else{
  if(file.seen.length<2)return shift;
  const missing=[0,1].find(i=>!file.seen.includes(i));
  if(missing!=null||index!==file.version){
   next.errors++;
   next.feedback=missing!=null?'Supervisor returned the file. You still need to verify a second source.':queue[id].versions[file.version].why+' Revise your handoff.';
  }else{
   next.finish=shift.minute+1;
   next.feedback=queue[id].versions[file.version].why;
  }
 }
 return {minute:shift.minute+1,files:shift.files.map(f=>f===file?next:f)};
}
