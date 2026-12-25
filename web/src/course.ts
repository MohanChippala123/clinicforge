import type {components} from './schema';
type Attempt=components['schemas']['EncounterState'];

export const lessons=[
  {id:'fatigue-01',mode:'practice',level:'Easy',goal:0,required:[],skill:'Learn the clinic',task:'Follow the guide through all four rooms. Collect two history details, examine the patient and explain your plan.'},
  {id:'breathing-01',mode:'practice',level:'Developing',goal:60,required:['pattern','reasoning','safety'],skill:'Ask better follow-ups',task:'Find out when symptoms appear and what brings them on. Explain how the change in airflow supports your assessment.'},
  {id:'sleep-01',mode:'independent',level:'Intermediate',goal:70,required:['focus','reasoning','safety'],skill:'Choose the right evidence',task:'Work without prompts. Look beyond the opening complaint and choose your first test carefully.'},
  {id:'energy-02',mode:'challenge',level:'Hard',goal:80,required:['focus','reasoning','safety'],skill:'Defend your decision',task:'Weigh an extra possible diagnosis. Explain the direction of both measurements and avoid extra tests.'}
] as const;
const rank=['practice','independent','challenge'];
const skillNames:Record<string,string>={
  pattern:'identify the symptom pattern',reasoning:'connect the evidence to your diagnosis',
  safety:'agree on a safe follow-up',focus:'start with the key test and avoid unnecessary orders'
};
export function lessonGoals(lesson:typeof lessons[number]){
  if(lesson.id==='breathing-01')return 'Ask about triggers, explain the result and agree on follow-up.';
  if(lesson.id==='sleep-01')return 'Start with the most relevant test. Allow at most one additional test. Explain the result and agree on follow-up.';
  return 'Choose one targeted test, justify your diagnosis and agree on follow-up.';
}
export function courseGaps(lesson:typeof lessons[number],attempt:Attempt){
  const missing=lesson.required.filter(id=>!attempt.evaluation?.criteria.some(c=>c.criterionId===id && c.verdict==='met')).map(id=>skillNames[id]);
  if(rank.indexOf(attempt.mode)<rank.indexOf(lesson.mode))missing.unshift('use '+lesson.mode+' mode or higher');
  if((attempt.evaluation?.score??-1)<lesson.goal)missing.unshift('reach '+lesson.goal+'%');
  return missing;
}
export function courseState(attempts:Attempt[]){
  const records=lessons.map(lesson=>{
    const runs=attempts.filter(a=>a.caseId===lesson.id && a.caseVersion==='2.0' && a.status==='completed'
      && rank.indexOf(a.mode)>=rank.indexOf(lesson.mode) && a.evaluation?.score!=null);
    const best=runs.length?Math.max(...runs.map(a=>a.evaluation!.score!)):null;
    // All skills must be demonstrated together in a single visit.
    return {...lesson,best,passed:runs.some(a=>courseGaps(lesson,a).length===0)};
  });
  const next=records.findIndex(r=>!r.passed);
  return {records,unlocked:next<0?records.length:next};
}
