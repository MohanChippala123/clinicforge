import type {components} from './schema';
type Attempt=components['schemas']['EncounterState'];

export const lessons=[
  {id:'fatigue-01',mode:'practice',level:'Easy',goal:0,skill:'Learn the clinic',task:'Follow the guide through all four rooms. Collect two history details, examine the patient and explain your plan.'},
  {id:'breathing-01',mode:'practice',level:'Developing',goal:60,skill:'Ask better follow-ups',task:'Find out when symptoms appear and what brings them on. Compare what changes before and after a test.'},
  {id:'sleep-01',mode:'independent',level:'Intermediate',goal:70,skill:'Choose the right evidence',task:'Work without prompts. Look beyond the opening complaint and choose your first test carefully.'},
  {id:'energy-02',mode:'challenge',level:'Hard',goal:80,skill:'Defend your decision',task:'Weigh an extra possible diagnosis. Choose only the tests you can justify and agree on a safe follow-up.'}
] as const;
const rank=['practice','independent','challenge'];
export function courseState(attempts:Attempt[]){
  const records=lessons.map(lesson=>{
    const scores=attempts.filter(a=>a.caseId===lesson.id && a.caseVersion==='2.0' && a.status==='completed'
      && rank.indexOf(a.mode)>=rank.indexOf(lesson.mode)).flatMap(a=>a.evaluation?.score==null?[]:[a.evaluation.score]);
    const best=scores.length?Math.max(...scores):null;
    return {...lesson,best,passed:best!==null && best>=lesson.goal};
  });
  const next=records.findIndex(r=>!r.passed);
  return {records,unlocked:next<0?records.length:next};
}
