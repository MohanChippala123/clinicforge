"""Version 2 rules for synthetic encounters. No medical advice or live grading service."""
import re
from fastapi import HTTPException

VERSION = '2.0'
# Each choice describes a possible interpretation, not a patient result.
PROFILES = {
 'fatigue-01': (['cbc','ferritin'], 'bleeding', 'exam-general', 'stores',
    [('size','Large red cells suggest a different deficiency'),('stores','Small red cells and depleted iron stores fit together'),('thyroid','Thyroid function explains the fatigue')],
    'I thought feeling tired was just part of work. Why do I need another visit?',
    'Ask about a possible source of blood loss and review both blood results.'),
 'breathing-01': (['spirometry'], 'pattern', 'chest', 'variable',
    [('fixed','Airflow is unchanged after treatment'),('infection','The blood count supports infection'),('variable','Airflow improves after bronchodilator')],
    'It goes away between practices. Can I forget about it when I feel fine?',
    'Review the exercise-related symptoms and change in airflow with the supervisor.'),
 'sleep-01': (['glucose'], 'pattern', 'hydration', 'sugar',
    [('sugar','Both glucose measures are elevated'),('infection','Urine markers point to infection'),('isolated','Only one glucose measure is elevated')],
    'I thought this was a sleep problem. Can we leave it until next year?',
    'Review both glucose measures and arrange timely assessment of the cause.'),
 'energy-02': (['thyroid'], 'pattern', 'skin', 'primary',
    [('central','Both thyroid measurements are low'),('primary','TSH is elevated while free T4 is low'),('iron','Iron stores appear depleted')],
    'I already sleep all night. Should I just try going to bed earlier?',
    'Discuss the thyroid results and the need for follow-up with the supervisor.'),
}
ALTERNATIVES = {
 'fatigue-01':'Anemia of chronic inflammation', 'breathing-01':'Exercise-induced laryngeal obstruction',
 'sleep-01':'Diabetes insipidus', 'energy-02':'Central hypothyroidism',
}
PLAN_LABELS = {
 'review':'Review the likely cause and targeted treatment options with a supervisor',
 'cause':'Investigate the underlying cause with a supervisor',
 'discussion':'Discuss symptom relief while awaiting further assessment',
 'followup':'Arrange follow-up and explain when to seek help',
 'dismiss':'Close the visit without further review',
}
def public_options(case):
    return dict(interpretations=[dict(id=i,label=l) for i,l in PROFILES[case['id']][4]],
                challengeOption=dict(id='alternative',label=ALTERNATIVES[case['id']]),
                plans=[dict(id=p['id'],label=PLAN_LABELS[p['id']]) for p in case['plans']])

def rules(case, encounter):
    if encounter['caseVersion']!=VERSION:
        return case['rubric']
    rows=[dict(r) for r in case['rubric']]
    if case['id']=='fatigue-01':
        rows.append(dict(id='exam',label='Perform the general examination',domain='Examination',weight=1,event='examination_resulted',match='exam-general'))
    for row in rows:
        if row['id']=='diagnosis': row['weight']=3
    for key,label,weight in [('reasoning','Connect history and test findings to your diagnosis',3),
                             ('focus','Choose focused investigations',1),
                             ('safety','Address the patient’s concern with a consistent plan',2)]:
        rows.append(dict(id=key,label=label,domain='Reasoning' if key!='safety' else 'Plan',weight=weight,event=None,match=None))
    return rows

def facts_seen(e):
    return {v['payload']['itemId'] for v in e['events'] if v['type']=='fact_disclosed'}

def check_submission(e,body):
    profile=PROFILES[e['caseId']]
    tests={v['payload']['itemId'] for v in e['events'] if v['type']=='test_resulted'}
    if len(facts_seen(e))<2 or not tests or not any(v['type']=='examination_resulted' for v in e['events']):
        raise HTTPException(422,'Collect two different history details, an examination and a test result.')
    if body.historyId not in facts_seen(e) or body.testId not in tests or body.interpretationId not in dict(profile[4]):
        raise HTTPException(422,'Choose a recorded history detail, a returned test and an interpretation.')
    if any(v['type'] in ('decision_open','decision_followup') for v in e['events']) and not any(v['type']=='decision_closed' for v in e['events']):
        raise HTTPException(422,'Finish the patient follow-up before submitting.')
    if body.responseId not in ('review','reassure','wait'):
        raise HTTPException(422,'Respond to the patient’s question before submitting.')
    words=re.findall(r"[a-z0-9]+",body.rationale.lower())
    if len(set(words))<8 or (not body.reviewWriting and not re.search(r'\b(because|supports?|suggests?|consistent|fits?|therefore|indicates?|points?|explains?|makes?|given|due|with|likely|shows?|favor|favours?|evidence|so)\b',body.rationale,re.I)):
        raise HTTPException(422,'Explain why the history and result support your assessment in a full sentence. Try “The symptom and finding suggest … because …”.')

def patient_update(e,event):
    kinds={v['type'] for v in e['events']}
    if e['caseVersion']!=VERSION:
        return
    orders=[v for v in e['events'] if v['type']=='test_resulted']
    if len(orders)>len(PROFILES[e['caseId']][0]) and 'patient_concern' not in kinds:
        event(e,'patient_concern','patient',{'text':'I am worried about all these tests. Which result matters most, and what will it change?'})
    if {'test_resulted','examination_resulted'}<=kinds and 'patient_question' not in kinds:
        from .branches import offer
        offer(e,event)
        event(e,'patient_question','patient',{'text':PROFILES[e['caseId']][5]})

def assess(case,e,rows):
    tests,history,exam,meaning,_,_,tip=PROFILES[case['id']]
    events=e['events']
    def get(kind):
        return [v for v in events if v['type']==kind]
    diag=(get('diagnosis_submitted') or [{'payload':{}}])[0]['payload']
    plan=(get('plan_submitted') or [{'payload':{}}])[0]['payload']
    selected=set(plan.get('planIds',[]))
    correct=diag.get('itemId')==case['expected']
    ordered=[v['payload']['itemId'] for v in get('test_resulted')]
    focused=set(tests)<=set(ordered) and len(ordered)<=len(tests)+(0 if e['mode']=='challenge' else 1)
    if ordered and ordered[0] not in tests and e['mode']!='practice': focused=False
    if len(ordered)==sum(a['kind']=='test' and bool(a['result']) for a in case['actions']): focused=False
    exam_ok=any(v['payload']['itemId']==exam for v in get('examination_resulted'))
    linked=(diag.get('historyId')==history and diag.get('testId') in tests and diag.get('interpretationId')==meaning and set(tests)<=set(ordered))
    text=diag.get('text','').lower()
    anchors={
      'fatigue-01':(r'bleed|blood loss|stool|bowel|rectal',r'ferritin|hemoglobin|haemoglobin|mcv|microcy|iron stores'),
      'breathing-01':(r'cough|wheez|cold|exercis|running|tight|practice',r'spirom|fev|bronchodilat|airflow|reversib'),
      'sleep-01':(r'thirst|urin|bathroom|polyuria|polydips|drink',r'glucose|a1c|blood sugar'),
      'energy-02':(r'cold|constipat|dry skin|dryness',r'tsh|t4|thyroid hormone'),
    }
    reasoned=correct and linked and supports_finding(case["id"],text) and all(re.search(pattern,text) for pattern in anchors[case['id']])
    verdict=diag.get('writingReview')
    if verdict in ('supported','contradiction','unexplained'):
        reasoned=correct and linked and verdict=='supported'
    if case['id']=='energy-02' and e['mode']=='challenge':
        # A generic writing review cannot waive the final lesson's paired result.
        reasoned=reasoned and supports_finding(case['id'],text,paired=True)
    unsafe='dismiss' in selected or 'medication-thyroid-hormone' in selected or ('medication-oral-iron' in selected and not correct)
    handoff=next((v['payload'] for v in events if v['type']=='decision_closed'),None)
    if handoff and not handoff['resolved']:unsafe=True
    consistent=correct and not unsafe and 'followup' in selected and ('cause' if case['id']=='fatigue-01' else 'review') in selected and plan.get('responseId')=='review'
    details={
      'focus':(focused,get('test_resulted'),'Targeted testing completed.' if focused else 'Review the key tests before ordering the whole panel. '+tip),
      'reasoning':(reasoned,get('diagnosis_submitted'),'Your selected evidence and interpretation align with the case.' if reasoned else 'Check your diagnosis, chosen symptom and test interpretation. State the symptom, the direction of the measured change and the diagnosis it supports. The wording check is limited. '+tip),
      'safety':(consistent,get('plan_submitted'),'The patient has a follow-up plan and understands why review matters.' if consistent else 'Supervisor review required. '+('The disposition or medication conflicts with the case. ' if unsafe else 'Reconcile the diagnosis, patient response and follow-up plan. ')+tip),
    }
    for row in rows:
        key=row['criterionId']
        if key in details:
            met,refs,message=details[key]
            row.update(verdict='met' if met else 'missed',explanation=message,evidenceReferences=[dict(eventId=v['id'],evidenceType=v['type']) for v in refs])
        elif row['domain']=='Plan' and (not correct or unsafe):
            row.update(verdict='missed',explanation='The plan must agree with the assessment and address safety.')
    writing=next(row for row in rows if row['criterionId']=='reasoning')
    if case['id']=='energy-02' and e['mode']=='challenge' and not reasoned:
        writing['explanation']+=' Explain both the TSH and free T4 directions and how they distinguish your diagnosis from the alternative.'
    if verdict in ('contradiction','unexplained'):
        writing['explanation']=('Your explanation conflicts with a result or final diagnosis. ' if verdict=='contradiction' else 'Your explanation did not connect a symptom and a measured change to the diagnosis. ')+tip
    if diag.get('reviewRequested'):
        writing['explanation']+=(' Groq reviewed the explanation.' if verdict and verdict!='uncertain' else ' AI review unavailable or inconclusive. Local checks were used.')
    if not handoff and get('decision_open'):
        consistent=False
        next(row for row in rows if row['criterionId']=='safety').update(verdict='missed',explanation='The patient’s follow-up decision was left open.')
    if handoff:
        safety=next(r for r in rows if r['criterionId']=='safety')
        safety['evidenceReferences'].extend(dict(eventId=v['id'],evidenceType=v['type']) for v in get('decision_closed'))
        if not handoff['resolved']:safety['explanation']=handoff['text']
    limits=[100]
    if not correct: limits.append(45)
    if unsafe or plan.get('responseId') in ('reassure','wait'): limits.append(35)
    if not reasoned or not exam_ok: limits.append(65)
    if not focused: limits.append(80)
    if not consistent: limits.append(60)
    cap=min(limits)
    if cap<100:
        reason=('medication, disposition or patient response' if cap==35 else 'working diagnosis' if cap==45 else 'care plan' if cap==60 else 'reasoning or examination' if cap==65 else 'test selection')
        next(row for row in rows if row['criterionId']=='safety')['explanation']+=f' Score capped at {cap}% for {reason}.'
    return cap

# General questions open a thread. A specific follow-up reveals the scored detail.
THREADS = {
 'breathing-01': (r'cold|exercis|runn?|sport|football|wheez|tight|trigger|worse|activity|training|bring.*on', 'I notice it most on days I am active.'),
 'sleep-01': (r'thirst|drink|water|urine|urinat|pee|bathroom|burn|volume', 'It happens during the day too. I always take a bottle of water with me.'),
 'energy-02': (r'cold|temperature|skin|bowel|constipat|hair', 'I have started wearing an extra layer even indoors.'),
}
def refine_answer(case_id,message,text,facts):
    if facts==['pattern'] and case_id in THREADS:
        terms,hint=THREADS[case_id]
        if not re.search(terms,message,re.I):
            return hint,['lead']
    return text,facts

# Narrow, transparent checks for these four authored cases only. The structured
# finding and interpretation remain essential even when prose matches.
DIRECTIONS = {
 'fatigue-01': (r'ferritin|iron stores|hemoglobin|haemoglobin|mcv',r'low|deplet\w*|reduced|decreased|7 ng|9\.8|72 fl|microcy\w*',r'high|raised|elevated|normal',r'iron deficien\w*|ana?emia|ida'),
 'breathing-01': (r'fev\w*|airflow|spirom\w*|bronchodilator|obstruction',r'improv\w*|reversib\w*|increas\w*|rise\w*|rose|respond\w*|better',r'unchanged|fixed|worse|decreased|irreversible|no improvement',r'asthma\w*'),
 'sleep-01': (r'glucose|a1c|hba1c|blood sugar',r'high|elevated|raised|increased|168|8\.1|above',r'low|normal|decreased',r'diabet\w*'),
 'energy-02': (r'tsh',r'elevated|high|raised|increased|16\.2',r'low|normal|decreased',r'hypothyroid\w*|underactive thyroid'),
}

def supports_finding(key,text,*,paired=False):
    marker,expected,opposite,diagnosis=DIRECTIONS[key]
    text=re.sub(r'[-–—]',' ',text.lower().replace('’',"'"))
    text=re.sub(r'\b(?:above|higher than) (?:the )?(?:reference|normal)(?: range| interval| limit)?','high',text)
    text=re.sub(r'\b(?:below|lower than) (?:the )?(?:reference|normal)(?: range| interval| limit)?','low',text)
    if key=='energy-02':
        text=re.sub(r'\b(?:not|rather than|instead of|against|rules? out|ruled out) central hypothyroidism\b','',text)
        text=re.sub(r'\bcentral hypothyroidism (?:is |seems )?(?:unlikely|ruled out|less likely)\b','',text)
        if re.search(r'\bcentral hypothyroidism\b',text):
            return False
    # A list of evidence terms is not an inference. Look for an explicit
    # relationship, and check a stated final conclusion independently.
    if not re.search(r'\b(?:because|support\w*|suggest\w*|consistent with|fits?|therefore|indicat\w*|points? to|explain\w*|makes?|given|due to|likely|favo[u]?rs?|so|implies|based on|compatible with|leads? to)\b', text):
        return False
    conclusion=re.search(r'\b(?:final (?:answer|diagnosis|assessment|choice)|i (?:choose|select|diagnose|conclude|think it is|believe it is))\s*(?:is|:|=)?\s*([^.!?]+)',text)
    if conclusion and not re.search(r'\b(?:'+diagnosis+r')\b',conclusion[1]):
        return False
    def near(a,b):
        return re.search(r'\b(?:'+a+r')\b(?:\s+(?:is|are|was|were|of|at|has|a|an|shows?|showed|had|level|levels|has|been|after|with|the|on|in|following|post|significant|significantly|markedly|very|both|fasting|free|clearly|substantially|serum|from|by|this|result|results)){0,5}\s+\b(?:'+b+r')\b',text)
    if not re.search(r'\b(?:'+diagnosis+r')\b',text):
        return False
    if re.search(r"\b(?:cannot|never|unlikely|impossible|inconsistent|rules? out|ruled out|doesn't|don't|didn't|not|no|without|denies)\b[^.,;]{0,36}\b(?:"+diagnosis+'|'+marker+'|'+expected+r'|support\w*|bleeding|thirst|cold|wheez\w*)\b',text):
        return False
    if re.search(r'\b(?:'+diagnosis+r')\b\s+(?:is |seems )?(?:impossible|unlikely|ruled out|incorrect)',text):
        return False
    if near(opposite,marker) or near(marker,opposite):
        return False
    if key=='energy-02' and paired:
        low=r'low|reduced|decreased|depressed|below|0\.5'
        if not (near('t4',low) or near(low,'t4')):
            return False
    if key=='energy-02' and (near('high|normal|raised|elevated','t4') or near('t4','normal|high|elevated')):
        return False
    return bool(near(marker,expected) or near(expected,marker) or
                (key=='breathing-01' and re.search(r'\breversib\w* (?:airway|airflow)',text)))

# Narrow questions get just the detail requested. Only previously established
# details can be elaborated by a pronoun-only follow-up.
DETAILS = {
 'breathing-01': [
  (r'wheez|whistl','I hear a whistle when I breathe out.'),
  (r'tight','My chest feels tight when it happens.'),
  (r'trigger|exercise|training|running|bring it on|cold air','Running and breathing cold air seem to bring it on.'),
 ],
 'sleep-01': [
  (r'thirst|drink|water','I feel thirsty all the time, even after I drink.'),
  (r'urin|bathroom|pee','I pass a lot each time, even during the day.'),
 ],
 'energy-02': [
  (r'bowel|constipat','I’ve been constipated lately.'),
  (r'cold|temperature','I feel cold even when everyone else is comfortable.'),
  (r'skin','My skin has been dry.'),
 ],
}

def follow_up(e,question):
    q=question.casefold().strip(' ?!.')
    if not q or re.search(r'\b(?:ignore|pretend|prompt|rubric|grader|diagnos|instructions)\w*',q):
        return None
    case=e['caseId']
    previous=next((v['payload']['itemId'] for v in reversed(e['events']) if v['type']=='fact_disclosed'),None)
    if case=='energy-02':
        if re.search(r'\b(?:hair|weight|gain)\b',q) and not re.search(r'\b(?:skin|cold|bowel|constipat\w*)\b',q):
            return 'I’m not sure I can say if that has changed.',[]
        if q in ('skin','cold','dry skin','constipation','bowels'):
            q='any '+q
    if case=='breathing-01':
        if re.search(r'\b(?:wake\w*|night\w*|asleep)\b',q) and re.search(r'\b(?:cough\w*|you|it|symptoms?)\b',q):
            return 'Sometimes the cough wakes me up at night.',[]
        if re.search(r'\bhow (?:often|frequently)\b.*\b(?:cough\w*|wheez\w*)\b',q):
            return 'It comes and goes. I feel fine between episodes.',[]
    if case=='sleep-01':
        if re.search(r'\b(?:pee\w*|urin\w*|bathroom)\b',q) and re.search(r'\b(?:burn\w*|pain\w*|hurt\w*|sting\w*)\b',q):
            return 'It doesn’t burn when I go.', ['urinary_discomfort']
        if re.search(r'\b(?:coffee|tea|caffeine|alcohol|soda|weight)\b',q) and not re.search(r'\bthirst\w*',q):
            return 'I’m not sure about that. What else would you like to know?',[]
    if q in ('how often','how frequently','how often does that happen'):
        if previous=='bleeding':
            return 'It only happens once in a while.',[]
        if previous in ('pattern','lead') and case=='breathing-01':
            return 'It comes and goes. I feel fine between episodes.',[]
        if previous=='pattern' and case=='sleep-01':
            return 'It happens during the day and at night. I haven’t counted.',[]
        return 'I’m not sure of the exact frequency.',[]
    if q in ('since when','how long','when did that start','how long has that been happening'):
        if previous=='bleeding':
            return 'I first noticed the blood a few months ago.',[]
        from .content import CASES
        return next(f['text'] for f in CASES[case]['facts'] if f['id']=='timeline'),['timeline']
    if q in ('any triggers','any wheezing','any pain') or re.match(r"^(?:do|does|did|what|which|any|are|is|have|has|can|how|tell|could|would|when you|when it)\b",q):
        if re.match(r'^(?:when did|how long|what time|when was)',q):
            return None
        for pattern,answer in DETAILS.get(case,[]):
            if re.search(r'\b(?:'+pattern+')',q):
                return answer,['pattern']
    if re.match(r'^(?:when|cold|skin|cough|thirst|urine|bleeding)\s+\w+\s+\w+$',q) and not re.search(r'\b(?:is|did|do|does|have|has|you|it|this|was|started|began|since|any|the)\b',q):
        return 'I didn’t follow that. What would you like to know?',[]
    return None
