export type Station='consult'|'exam'|'lab';
type Clue=[string,string,boolean?];
type Visit={opening:string; consult:Clue[];exam:Clue[];lab:Clue[];plans:[string,string,boolean?][]};
export const returns:Record<string,Visit>={
 'fatigue-01':{
  opening:'I’m less tired now, so I almost cancelled. Something else is still bothering me.',
  consult:[['Ask about work','I managed two short shifts this week.'],['Ask what has continued','I’m still having the same heavy bleeding. I thought that would stop too.',true],['Ask about sleep','I’m sleeping about as long as before.']],
  exam:[['Compare appearance','The examiner still records pallor, although the patient looks more alert.',true],['Review pulse','The pulse was recorded after a walk from reception. There is no resting comparison.'],['Check the old exam','The previous visit described fatigue and pallor.']],
  lab:[['Check collection dates','The blood count is new, but the ferritin value on the screen is from the first visit.',true],['Read the summary banner','The portal marks the blood count as improved.'],['Read the iron panel','Ferritin 7 ng/mL. The summary does not show a collection date.']],
  plans:[['Close the case based on improved energy','Feeling better leaves the ongoing bleeding unexplained.'],['Report persistent bleeding and separate current findings from old iron studies','You caught an old result being displayed alongside new findings. The supervisor can review the continuing concern.',true],['Describe the old ferritin as a repeat result','Verify the collection date before claiming a trend.']]
 },
 'breathing-01':{
  opening:'I went back to practice. The coach says I looked fine, but I had to sit out again.',
  consult:[['Ask the coach’s impression','The coach only watched the warm-up.'],['Ask about symptoms now','I’m comfortable sitting here.'],['Reconstruct the session','The tightness started during sprints. I stopped before the coach came back.',true]],
  exam:[['Read the resting check','The seated check is unremarkable.'],['Compare the observation times','The first observation was made twenty minutes after the sprints stopped.',true],['Check attendance','The attendance sheet lists the whole practice as completed.']],
  lab:[['Read the paired readings','The earlier test recorded FEV₁ rising from 2.50 to 3.05 L. No exercise trial is recorded.',true],['Read the last value','The final reading is 3.05 L.'],['Check blood count','The previous hemoglobin was 14.2 g/dL.']],
  plans:[['Count attendance as a completed exercise trial','The patient stopped before the session ended.'],['Use the resting check to describe the sprint','The check took place after recovery.'],['Report the exertional episode, timing gap and limits of the prior test for review','You separated an observed recovery from what actually happened during exercise.',true]]
 },
 'sleep-01':{
  opening:'My tracker says I’m sleeping better. Why am I still getting up so much?',
  consult:[['Ask what wakes them','I wake up to pass a lot of urine. I’m still thirsty even on days off.',true],['Ask about the tracker','It gave me a sleep score of 84.'],['Ask about the rota','I’m back on day shifts this week.']],
  exam:[['Read the intake weight','Today’s weight is recorded without a prior measurement.'],['Check the schedule','The visit was booked as a sleep review.'],['Compare hydration notes','The examiner again notes dry mouth despite the change in shift pattern.',true]],
  lab:[['Read the portal headline','One result is labelled fasting glucose.'],['Verify the sample conditions','The patient ate before this new sample. The original fasting result and HbA1c are separate records.',true],['Review the urine strip','The old strip showed glucose. No new strip is recorded.']],
  plans:[['Compare both glucose readings as fasting samples','The new sample was collected after a meal.'],['Flag the sample mismatch and persistent symptoms for supervisor review','You avoided inventing a fasting trend and kept the remaining symptoms in the handoff.',true],['Close the concern because sleep improved','The shift change did not resolve the thirst or frequent urination.']]
 },
 'energy-02':{
  opening:'My portal says the results are normal now. I still feel cold. Did I miss something?',
  consult:[['Ask about sleep','I still sleep most of the night.'],['Ask to see the report','It’s a screenshot my mother forwarded. We both use the same clinic.',true],['Ask about the weather','It feels cold even when everyone else is comfortable.']],
  exam:[['Review today’s skin findings','The examiner still notes dry skin. The symptom pattern has not clearly resolved.',true],['Read the intake form','The reason for the visit is listed as results review.'],['Check the old appointment','The appointment was moved to this morning.']],
  lab:[['Read the screenshot','The screenshot shows two values in range.'],['Check the reference range','The screenshot uses the same reference ranges as the clinic.'],['Match the record identifiers','The screenshot belongs to a different patient. The original chart still shows high TSH and low free T4.',true]],
  plans:[['Exclude the unmatched report and hand off the verified findings','You caught a record mismatch before it changed the assessment.',true],['Use the screenshot as the latest result','The newer document belongs to someone else.'],['Combine both reports into a single trend','Matching reference ranges do not establish patient identity.']]
 }
};
