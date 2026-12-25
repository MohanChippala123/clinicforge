import type {ReactNode} from 'react';

const terms:Record<string,string>={
  'exam-general':'Look for visible clues. “Conjunctival pallor” means the lining inside the eyelid looks pale. Record what you see before deciding why.',
  chest:'Listen as the patient breathes out. A wheeze is a whistling sound. “On both sides” means you hear it over both lungs.',
  heart:'Listen to the timing of the heartbeat and for extra sounds. A murmur is a sound made by blood flowing through the heart.',
  hydration:'Check for signs of fluid loss. Capillary refill is how quickly color returns after pressing on the skin.',
  abdomen:'Check the belly and sides for tenderness. Tenderness means pressing on an area hurts.',
  skin:'Compare skin temperature and texture with the resting pulse, the number of heartbeats per minute.',
  neck:'Check for swelling or lumps. “Palpable” means you can feel something with your fingers.',
  cbc:'A blood count measures blood cells. Hemoglobin carries oxygen. MCV is the average size of a red blood cell. WBC counts white cells. Platelets help blood clot.',
  ferritin:'Ferritin stores iron. This blood test gives you a clue about how much iron the body has in reserve.',
  tsh:'TSH is a signal that tells the thyroid gland to make hormones. Compare the result with the reference range when shown.',
  thyroid:'TSH is the signal to the thyroid. Free T4 is a thyroid hormone available to the body. Compare each number with its own range.',
  spirometry:'This measures how much air the patient can blow out. FEV₁ is the first second, FVC is the full forced breath. Compare before and after medicine that opens the airways.',
  glucose:'Fasting glucose measures blood sugar after going without food. HbA1c reflects average blood sugar over roughly three months. Compare the short and longer views.',
  urinalysis:'This checks a urine sample for substances such as sugar and signs of infection. A negative result means that marker was not detected.'
};

export function ActionHelp({id,available}:{id:string;available:boolean}){
  const text=available?terms[id]:'This simulation has no result for this option. Recording it documents the attempt but does not count as a finding.';
  return text?<details className="action-help"><summary>{available?'What does this check?':'Why is this unavailable?'}</summary><p>{text}</p></details>:null;
}

type GuideProps={
  tool:'interview'|'exam'|'lab'|'plan'|'chart'; name:string; modern:boolean;
  count:number; replies:number; exam:boolean; tests:boolean; next?:string;
  pending:boolean; followup:boolean; prompt?:string; missing:string[];
  diagnosis:string; history:string; test:string; interpretation:string; rationale:string;
  response:string; plans:number; interviewTip:string; examTip:string; labTip:string;
};

export function VisitGuide(p:GuideProps){
  const needed=p.modern?2:1;
  const leave=p.next?'Choose “Leave monitor”, then follow the map to '+p.next+'.':'Return to Care Planning to review and submit.';
  let title='', hint='', more:ReactNode;
  if(p.tool==='interview'){
    title='Interview · '+Math.min(p.count,needed)+' of '+needed+' details'+(p.count>=needed?' collected':' needed');
    hint=p.count>=needed?leave:p.replies>0 && !p.count?'No new detail yet. Ask one specific question about when this began.':p.count?'Ask about a different topic. '+(p.prompt?'Try “'+p.prompt+'”':'Ask how this affects daily life.'):'Ask '+p.name+' when this started. Choose Onset, then Send question.';
    if(p.interviewTip){
      if(p.count>=needed)title='Interview · follow-up';
      hint=p.interviewTip;
    }
    more=<ol><li>History means what the patient tells you. Read the opening message, then ask one question at a time. A starter fills the box so you can edit it before sending.</li>
      <li>Onset means when the problem began. Daily life asks what has become harder. Listen for other symptoms or triggers that might separate two possible causes.</li>
      <li>The counter tracks different facts, not messages. If it stays the same, change the topic. You can keep asking after reaching the minimum.</li>
      <li>Open Patient chart to reread answers. Station tools brings you back to this conversation.</li></ol>;
  }else if(p.tool==='chart'){
    title='Patient chart';
    hint='Use this record to check what the patient said and what you measured. Choose Station tools to return.';
    more=<p>Pick one symptom, one observation from the exam and one test result. Ask yourself whether they fit the same explanation. You can reopen this chart at any monitor.</p>;
  }else if(p.tool==='exam'||p.tool==='lab'){
    const lab=p.tool==='lab', done=lab?p.tests:p.exam;
    title=lab?'Diagnostics · '+(done?'result recorded':'choose a test'):'Examination · '+(done?'finding recorded':'look for a clue');
    hint=p.pending && !p.followup?'Read the patient’s question below and choose how to respond.':p.followup?'The patient has a follow-up question. Choose another response below.':done?leave:lab?'Pick one question the test could answer. Select Request, then read the result on its card.':'Choose an available exam and select Request. Read the finding that replaces the button.';
    const tip=lab?p.labTip:p.examTip;
    if(tip && !p.pending){
      if(done)title=lab?'Diagnostics · compare results':'Examination · follow-up';
      hint=tip;
    }
    more=<ol>{lab?<><li>A test measures something you cannot tell just by looking. Before ordering, name two possible causes and ask which result would help tell them apart.</li><li>The prediction is optional. Your first test saves it. You can change your mind in Care Planning.</li><li>A reference range shows typical values for that measurement. Compare like units and look for what is higher, lower or unchanged. One result rarely explains the whole story.</li><li>Order another test only if it answers a question you still have. Ordering everything can lower your focus score.</li></>:<><li>An exam is what you observe, hear or feel. A finding is what the exam reveals. Choose an exam connected to the patient’s symptoms.</li><li>Open “What does this check?” for unfamiliar words. A normal finding can also help narrow the possibilities.</li></>}
      <li>The game saves results automatically. “Record unavailable” gives you no evidence. Open Patient chart to compare results with the interview.</li></ol>;
  }else{
    const words=new Set(p.rationale.toLowerCase().match(/[a-z0-9]+/g)).size;
    const tasks:[boolean,string][]=[
      [!p.missing.length,'Leave the monitor and collect '+p.missing.join(', ')+'. Your draft stays here.'],
      [!p.pending,'Read the patient’s question and choose a reply. Continue until you see Handoff outcome.'],
      ...((p.interviewTip||p.examTip||p.labTip)?[[false,'Before choosing a diagnosis, revisit '+p.next+'. '+(p.interviewTip||p.examTip||p.labTip)]] as [boolean,string][]:[]),
      [!!p.diagnosis,'Choose a working diagnosis. This is your best explanation so far.'],
      [!p.modern||!!p.history,'Choose the patient answer that best supports your explanation.'],
      [!p.modern||!!p.test,'Select the test result that helped you decide.'],
      [!p.modern||!!p.interpretation,'Choose what the result means. Look at which measurements changed and in which direction.'],
      [p.modern?words>=8:!!p.rationale.trim(),'Explain why the clues fit together.'+(p.modern?' '+words+' of 8 different words.':'')],
      [!p.modern||!!p.response,'Answer the patient’s question in the Respond section. Consider what is still uncertain.'],
      [p.plans>0,'Choose what happens next under Management & disposition. Select all actions you intend to take.']
    ];
    title='Care planning';
    hint=tasks.find(([ready])=>!ready)?.[1]??'Review your choices, then select Complete encounter & debrief. This ends the attempt.';
    more=<ol><li>Open Evidence to use in your rationale to review your notes. A diagnosis names a possible cause. An interpretation explains what a measurement tells you.</li>
      <li>A rationale is your reasoning. Try “I think ___ because the patient described ___ and the test showed ___, which suggests ___.” Replace the blanks with this patient’s evidence.</li>
      <li>Management means what you plan to do. Disposition means what happens after the visit. Consider follow-up and what should prompt a return. Medication choices, when shown, are optional.</li>
      <li>The guide checks for missing entries. The debrief evaluates your reasoning and choices.</li></ol>;
  }
  return <aside className="visit-coach" aria-label="Guided walkthrough">
    <div role="status"><strong>{title}</strong> {hint}</div>
    <details><summary>Explain this step</summary>{more}</details>
  </aside>;
}
