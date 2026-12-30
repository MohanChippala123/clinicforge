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

// Counterfactuals replay the same week. An old conclusion is deliberately
// available again so players must check whether its premise still holds.
export const alternatives:Record<string,Visit>={
 'fatigue-01':{
  opening:'I got a message saying the repeat test was done. I never made it to the lab.',
  consult:[['Ask what has continued','The bleeding stopped before my last shift.'],['Ask about sleep','I slept better yesterday.'],['Trace the appointment','I checked in on my phone, but left for work before anyone took blood.',true]],
  exam:[['Compare appearance','The examiner describes the patient as more alert.'],['Review the collection log','The nurse recorded a visit but no specimen collection.',true],['Check the old exam','Pallor was recorded at the original visit.']],
  lab:[['Check collection dates','The banner shows today’s date.'],['Check the specimen number','The report has the original specimen number. Today’s date is the reprint date.',true],['Read the summary banner','The portal says “complete”.']],
  plans:[[returns['fatigue-01'].plans[1][0],'The bleeding stopped. The problem is whether a repeat sample exists.'],['Flag the duplicate report and arrange a feasible collection with the team','Check-in, collection and report printing are different events. You verified which ones actually happened.',true],['Use the reprinted result as evidence of no improvement','The same sample cannot establish a trend.']]
 },
 'breathing-01':{
  opening:'I finished every sprint. Now the coach wants me to send my whole chart to the team chat.',
  consult:[['Reconstruct the session','I finished practice and stayed for the team meeting.'],['Ask what I agreed to share','I agreed to a private discussion with the coach about practice limits, nothing else.',true],['Ask about symptoms now','I’m fine sitting here today.']],
  exam:[['Check who attended','The coach left before the review. The patient asked to speak alone.',true],['Read the resting check','The resting observations were recorded this morning.'],['Check attendance','The practice log confirms attendance.']],
  lab:[['Read the paired readings','Both readings are still in the record.'],['Preview the proposed attachment','The export includes unrelated visit notes and identifiers, not just the activity summary.',true],['Check test dates','The last test was at the previous appointment.']],
  plans:[['Forward the chart privately to the coach','A private channel does not expand the scope of permission.'],[returns['breathing-01'].plans[2][0],'There was no interrupted sprint this time. What did the patient authorize?'],['Confirm the agreed scope and discuss a limited summary with the supervisor','You separated the patient’s permission for a conversation from permission to distribute records.',true]]
 },
 'sleep-01':{
  opening:'I followed the fasting instructions this time. The lab says my repeat test is missing.',
  consult:[['Verify the collection visit','I went to the other branch before breakfast. They printed a receipt under my old surname.',true],['Ask about the rota','I’m working days this week.'],['Ask about the tracker','It shows six hours of sleep.']],
  exam:[['Review today’s intake','The nurse recorded today’s weight.'],['Compare registration details','The intake record lists a recent name change and two chart numbers.',true],['Check the schedule','The visit was booked for the morning.']],
  lab:[['Trace the accession','The receipt matches a sample in an unlinked chart. Identity verification is pending.',true],['Read the portal headline','No new result appears under the current surname.'],['Read the original panel','The first visit included a fasting glucose and HbA1c.']],
  plans:[['Request identity reconciliation before using the unlinked result','You traced the sample without assuming that a matching name or receipt proves ownership.',true],['Copy the result across because the receipt matches','A matching receipt is a lead. The identity check is still open.'],[returns['sleep-01'].plans[1][0],'There is no evidence of a meal before collection in this version. Trace the record instead.']]
 },
 'energy-02':{
  opening:'This time I brought my own report. Two people called me with different results.',
  consult:[['Ask to see the report','The name and date of birth match my chart.'],['Ask about the weather','I still need an extra layer indoors.'],['Reconstruct the calls','The first caller read the morning printout. The second mentioned a correction that afternoon.',true]],
  exam:[['Review today’s skin findings','The examiner records dry skin.'],['Check the intake paperwork','The desk scanned the morning copy before the second call.',true],['Check appointment time','The patient arrived ten minutes early.']],
  lab:[['Compare report versions','Both reports match this patient and specimen. The lab marked the morning version superseded.',true],['Match the record identifiers','Both documents have matching identifiers.'],['Read the reference range','Both printouts use the same reference ranges.']],
  plans:[['Treat the two values as a change over time','Both versions describe the same specimen.'],[returns['energy-02'].plans[0][0],'Both reports belong to this patient. Check their version history.'],['Flag the correction and confirm the current report with the lab and supervisor','You distinguished a corrected report from a second measurement and kept the obsolete copy out of the handoff.',true]]
 }
};

export function reviewHandoff(story:Visit,picks:Partial<Record<Station,number>>,index:number){
 const wrong=(['consult','exam','lab'] as const).filter(s=>!story[s][picks[s]??-1]?.[2]);
 const [,feedback,correct]=story.plans[index];
 return {success:!!correct&&!wrong.length,recheck:correct?wrong:[],feedback:correct&&wrong.length?'':feedback};
}
