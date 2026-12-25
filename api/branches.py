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
        options=[dict(id='a',label=row[4]),dict(id='b',label=DISTRACTORS[key])]
        if int(e['id'][-1],16)%2:options.reverse()
        for i,opt in enumerate(options):opt['id']=str(i)
        event(e,'decision_followup','patient',dict(text=row[2],task=row[3],route=choice,options=options))
    else:
        row=next(r for r in CASES[key][1] if r[0]==pending['payload']['route'])
        ok=option['label']==row[4]
        event(e,'decision_closed','patient' if ok else 'system',dict(resolved=ok,text=row[5] if ok else 'Supervisor stepped in. '+row[4]))
