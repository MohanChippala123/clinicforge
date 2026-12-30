"""Synthetic learner decisions. Feedback and outcomes stay private until chosen."""
from fastapi import HTTPException

# prompt, route, label, patient reply, follow-up task, successful next action, closure
CASES={
 'fatigue-01': ('I have to leave for work. Can we finish this quickly?', [
 ('visit','Ask what makes a return visit difficult.',"I can come back before my shift, but I need to know why it matters.",'Agree on a workable handoff in the planning office.','Arrange a morning review and explain the unresolved cause.','A morning review works. I’ll bring my questions.'),
 ('results','Go through the blood results first.',"If the tests explain why I’m tired, why do we need another visit?",'Explain the difference between a finding and its cause.','Explain that the result alone does not establish the cause.','I understand why we still need to look for the cause.')]),
 'breathing-01': ('My team plays tomorrow. What should I tell my coach?', [
 ('activity','Explore what happens during practice.',"I stop to catch my breath, then go straight back on because I don’t want to lose my spot.",'Address pressure to play in the planning office.','Include the coach in a supervised safety plan with permission.','I’ll ask the coach to join the discussion.'),
 ('results','Discuss the test results first.',"So if I feel fine sitting here, am I cleared to play?",'Respond to the request for clearance.','Explain the limits of a resting assessment and seek supervisor review.','I’ll wait for the review before deciding about the match.')]),
 'sleep-01': ('I’m on nights this week. Can we handle this without another appointment?', [
 ('schedule','Explore the scheduling problem.',"I finish at seven. I could stay for a morning visit.",'Arrange a practical handoff.','Coordinate a prompt review around the shift.','I can make that visit after work.'),
 ('results','Explain what the measurements tell us.',"Does that mean we already know exactly what type it is?",'Discuss what remains uncertain.','Separate the abnormal measurements from classification.','I see why the team needs to review the type.')]),
 'energy-02': ('My mother has leftover tablets. Should I just use hers?', [
 ('history','Ask about access to medicines.',"I haven’t taken anything. I thought borrowing hers might save time.",'Address the medication-sharing risk.','Discuss why a personal medication review is needed.','I’ll leave her tablets alone and bring my own results.'),
 ('results','Compare symptoms and test findings.',"We have similar symptoms. Wouldn’t we need the same treatment?",'Address the assumption about identical treatment.','Explain why treatment decisions require individual review.','I’ll discuss my own results with the clinician.')]),
}
DISTRACTORS={
 'fatigue-01':'Leave further review open until fatigue worsens.',
 'breathing-01':'Use comfort at rest as the only clearance criterion.',
 'sleep-01':'Postpone the discussion until the shift schedule changes.',
 'energy-02':'Assume similar symptoms mean identical treatment.',
}

# Patient callback, best response and two alternatives with targeted feedback.
CALLBACKS={
 'fatigue-01':{
  'visit':("My manager changed my shift. I can’t make that morning appointment. What now?",
    "Find a time together and confirm who will review the cause.",
    ("Send the results again and leave the booking to the patient.","The barrier is timing. Sending more information leaves the review unbooked."),
    ("Save the morning slot and send an extra reminder.","A reminder cannot resolve a shift conflict.")),
  'results':("I told my family the blood work explains exactly why this happened. Did I get that right?",
    "Separate what the blood work measured from what still needs investigating.",
    ("Read the numbers back and confirm the patient remembers them.","Remembering numbers does not show understanding of the remaining uncertainty."),
    ("Use the most likely cause as the final explanation for now.","A likely cause is still a hypothesis."))},
 'breathing-01':{
  'activity':("The coach wants my whole chart. I only wanted help talking about practice.",
    "Agree what can be shared and plan the conversation with the supervisor.",
    ("Send the interview summary so the coach has the full picture.","Permission for a conversation does not cover sharing the chart."),
    ("Leave the coach out and let the player handle the pressure alone.","The player asked for support. Clarify the limits of that support.")),
  'results':("I felt fine watching practice today. Can I tell the team that counts as a trial?",
    "Compare watching with playing and take the clearance question to the supervisor.",
    ("Record the symptom-free afternoon as a successful exercise trial.","Watching and exercising expose the patient to different demands."),
    ("Ask the coach to decide based on the last few practices.","The coach can describe observations but cannot resolve the clinical question."))},
 'sleep-01':{
  'schedule':("I was asleep when the clinic called after my night shift. I missed the review.",
    "Agree on a reachable time and confirm who will make the next contact.",
    ("Repeat the call at the same time on the next working day.","That repeats the scheduling problem."),
    ("Leave a portal message and mark the review complete.","A sent message does not confirm that the patient received a review.")),
  'results':("My dad has the same symptoms. Does that settle which type I have?",
    "Treat family history as a clue and explain what the results leave open.",
    ("Use the family member’s classification as the working conclusion.","Family history alone does not classify this patient’s condition."),
    ("Repeat the measured values without discussing the family history.","The patient is asking how family history changes the interpretation."))},
 'energy-02':{
  'history':("I left Mum’s tablets alone, but getting my own appointment costs too much.",
    "Explore the cost barrier and ask the team about accessible review options.",
    ("Repeat the warning about sharing and end the call.","The patient already understood that warning. Cost is the new barrier."),
    ("Send the same booking link with a reminder to schedule.","The patient needs a feasible route to care, not a reminder.")),
  'results':("Mum and I compared our reports. The same line is flagged. What should I bring?",
    "Bring your own results and medication list for an individual review.",
    ("Bring only the matching flagged values for comparison.","A matching flag leaves out the rest of the patient’s own information."),
    ("Bring your mother’s treatment plan as the template for yours.","Similar results do not make two treatment plans interchangeable."))},
}

# A reasonable action in isolation can still miss the patient's priority.
PARTIAL={
 'fatigue-01':{'visit':'Provide a work note and let the patient arrange a return visit.',
               'results':'Explain how the laboratory flags abnormal values and send a copy.'},
 'breathing-01':{'activity':'Ask for a training diary without discussing pressure from the team.',
                 'results':'Give the coach the resting observations to interpret at practice.'},
 'sleep-01':{'schedule':'Keep the usual midday appointment and offer a reminder call.',
             'results':'Explain the reference ranges and defer the question about type.'},
 'energy-02':{'history':'Ask the patient to bring the family prescription to the next visit.',
              'results':'Compare the two symptom lists and leave the medication question open.'},
}

def options_for(labels):
    from secrets import SystemRandom, token_hex
    options=[dict(id=token_hex(6),label=label) for label in labels]
    SystemRandom().shuffle(options)
    return options

def offer(e,event):
    prompt,choices=CASES[e['caseId']]
    event(e,'decision_open','patient',dict(text=prompt,options=[dict(id=row[0],label=row[1]) for row in choices]))

def choose(e,choice,event):
    key=e['caseId']
    pending=next((v for v in reversed(e['events']) if v['type'] in ('decision_open','decision_followup','decision_closed')),None)
    if not pending or pending['type']=='decision_closed':
        raise HTTPException(409,'There is no pending patient decision.')
    option=next((o for o in pending['payload']['options'] if o['id']==choice),None)
    if not option:raise HTTPException(422,'Choose one of the current responses.')
    event(e,'decision_selected','learner',dict(text=option['label'],itemId=choice),[pending['id']])
    if pending['type']=='decision_open':
        row=next(r for r in CASES[key][1] if r[0]==choice)
        options=options_for([row[4],DISTRACTORS[key],PARTIAL[key][choice]])
        event(e,'decision_followup','patient',dict(text=row[2],task=row[3],route=choice,options=options))
        return
    state=pending['payload']
    route=state['route']
    row=next(r for r in CASES[key][1] if r[0]==route)
    prompt,best,*alternatives=CALLBACKS[key][route]
    if state.get('stage')!='callback':
        ok=option['label']==row[4]
        feedback=row[5] if ok else 'Supervisor stepped in. '+row[4]
        event(e,'decision_followup','patient',dict(stage='callback',route=route,prior=feedback,initialResolved=ok,
              text=prompt,task='What changed since the visit? Choose your response.',
              options=options_for([best]+[label for label,_ in alternatives])))
        return
    if option['label']!=best:
        reason=next(reason for label,reason in alternatives if label==option['label'])
        remaining=[o['label'] for o in state['options'] if o['id']!=choice]
        event(e,'decision_followup','patient',{**state,'task':reason+' Try again.',
              'retry':True,'options':options_for(remaining)})
        return
    outcome=state['prior']+' Follow-up: '+best
    if state.get('retry'): outcome+=' You revised your response after feedback.'
    event(e,'decision_closed','patient',dict(resolved=state['initialResolved'],text=outcome))
