import {PatientView} from './PatientView';
import {Spirometry,TraceSummary,type TraceReview} from './Spirometry';
import {ShiftDesk} from './ShiftDesk';
import {ReturnVisit} from './ReturnVisit';
import {courseState,lessons,lessonGoals,courseGaps} from './course';
import {VisitGuide,ActionHelp} from './VisitGuide';
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import type { components } from './schema';
import './style.css';
import './studio.css';
import './interactionMotion.css';
import './casebook.css';
import './shell.css';
import './coursePolish.css';
import './clinicalPolish.css';
import './hudPolish.css';
import { CaseLoader, CasePortrait, CompletionBurst, NoticeToast, ParticipantAvatars, StateLabel, SuccessCheck } from './interactionMotion';
const WalkableClinic = lazy(() => import('./WalkableClinic'));
import { clinicRooms, type RoomId } from './roomCatalog';

type Case = components['schemas']['PublicCase'];
type Brief = components['schemas']['Brief'];
type Encounter = components['schemas']['EncounterState'];
type Event = components['schemas']['Event'];
type Filter = 'All' | 'Conversation' | 'Tests & exams' | 'Plan';
const uid = () => crypto.randomUUID();
const eventText = (event: Event) => String(event.payload.text ?? event.payload.itemId ?? event.type.replaceAll('_', ' '));
const time = (date: string) => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const dateTime = (date: string) => new Date(date).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
function Forecast({choices,busy,request,breathing,guided}:{choices:string[],busy:boolean,breathing:boolean,guided:boolean,request:(value:string,review?:TraceReview)=>void}) {
  const [started,start]=useState(false);
  const [choice,choose]=useState('');
  if(started)return <Spirometry busy={busy} guided={guided} request={review=>request(choice,review)}/>;
  return <div className="forecast">
    <label>What do you expect?
      <select value={choice} disabled={busy} onChange={e=>choose(e.target.value)}>
        <option value="">Predict a result</option>
        {[...choices,'Not sure yet'].map(value=><option key={value}>{value}</option>)}
      </select>
    </label>
    <small>Practice only · No points lost for changing your mind.</small>
    <button type="button" className="secondary" disabled={busy || !choice} onClick={()=>breathing?start(true):request(choice)}>{breathing?"Open spirometer":"Request"}</button>
  </div>;
}

function Comparison({result,review=false}:{result:Event,review?:boolean}) {
  const data=result.payload.forecast as {expected:string;observed:string;explanation:string}|undefined;
  if(!data)return null;
  const unsure=data.expected==='Not sure yet';
  return <div className="test-comparison">
    <strong>{unsure?'Read the finding':data.expected===data.observed?'Prediction matched':'Revisit your prediction'}</strong>
    {!unsure && <div>Expected · {data.expected}</div>}
    <div>Observed · {data.observed}</div>
    {review ? <details><summary>How does this fit the case?</summary>{data.explanation}</details> : <p>{data.explanation}</p>}
  </div>;
}

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let response: Response;
  try { response = await fetch('/api' + path, { method, headers: { 'Content-Type': 'application/json', 'X-Clinicforge': '1' }, body: body === undefined ? undefined : JSON.stringify(body) }); }
  catch { throw new Error('Could not reach PreClinic. Check your connection and try again.'); }
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed (${response.status}). Please retry.`);
  }
  if (response.headers.get('content-type')?.includes('text/event-stream')) {
    const stream = await response.text();
    const data = stream.split('\n').find(line => line.startsWith('data: '));
    if (!data) throw new Error('No finalized patient turn was returned. Refresh the encounter to recover.');
    return JSON.parse(data.slice(6));
  }
  return response.json();
}
function Findings({ events, brief, onSource }: {events: Event[]; brief: Brief; onSource: (id: string) => void}) {
  if (!events.length) return <p>No results recorded yet.</p>;
  return <ul className="chart-evidence">{events.map(event => <li key={event.id}>
    <strong>{brief.actions.find(action => action.id === event.payload.itemId)?.label ?? 'Finding'}</strong>
    <button type="button" onClick={() => onSource(event.id)}>{eventText(event)}</button>
  </li>)}</ul>;
}

function App() {
  const [level,setLevel] = useState('practice');
  const [historyId,setHistoryId]=useState('');
  const [testId,setTestId]=useState('');
  const [interpretationId,setInterpretationId]=useState('');
  const [reviewWriting,setReviewWriting]=useState(false);
  const [responseId,setResponseId]=useState('');
  const [cases, setCases] = useState<Case[]>([]);
  const [briefs, setBriefs] = useState<Brief[]>([]);
  const [selectedId, selectCase] = useState('');
  const [encounter, setEncounter] = useState<Encounter | null>(null);
  const [attempts, setAttempts] = useState<Encounter[]>([]);
  const [view, setView] = useState<'library' | 'history' | 'encounter' | 'account'>(() => window.location.hash === '#signup' ? 'account' : 'library');
  const [course,setCourse]=useState(true);
  const {records,unlocked}=courseState(attempts);
  const reviewedLesson=lessons.find(l=>l.id===encounter?.caseId);
  const gaps=reviewedLesson && encounter?.status==='completed'?courseGaps(reviewedLesson,encounter):[];
  const currentIndex=records.findIndex(r=>r.id===selectedId);
  const lessonIndex=currentIndex>=0 && currentIndex<=unlocked?currentIndex:Math.min(unlocked,records.length-1);
  const lesson=records[lessonIndex];
  const launchId=course?lesson.id:selectedId;
  const launchMode=course?lesson.mode:level;
  const resume=attempts.find(a=>a.caseId===launchId && a.mode===launchMode && a.status==='active');
  function showCourse(){setCourse(true);selectCase('');setView('library');window.scrollTo(0,0);}
  const brief = briefs.find(item => item.id === (view === 'encounter' ? encounter?.caseId : launchId)) ?? briefs[0];
  const guided=(view==='encounter' ? encounter?.mode : launchMode)==='practice';
  const modern=encounter?.caseVersion==='2.0';
  const challenge=encounter?.mode==='challenge';
  const diagnoses=brief ? [...brief.diagnoses,...(challenge?[brief.challengeOption]:[])]:[];
  const [username, setUsername] = useState<string | null>(null);
  const [accountName, setAccountName] = useState('');
  const [password, setPassword] = useState('');
  const [registering, setRegistering] = useState(() => window.location.hash === '#signup');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [dissolvingMessage, setDissolvingMessage] = useState('');
  const [celebratedAttempt, setCelebratedAttempt] = useState<string>();
  const [favoriteCase, setFavoriteCase] = useState<string | null>(() => {
    try { return localStorage.getItem('preclinic.saved-case'); } catch { return null; }
  });
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const [tab, setTab] = useState<'History' | 'Examination' | 'Tests' | 'Assessment'>('History');
  const [tool, setTool] = useState<'interview' | 'exam' | 'lab' | 'plan' | 'chart' | null>(null);
  const floor = useRef<HTMLDivElement>(null);
  const workspaceHeading = useRef<HTMLHeadingElement>(null);
  const timelineHeading = useRef<HTMLHeadingElement>(null);
  const timeline = useRef<HTMLDivElement>(null);
  const [sending,setSending]=useState(false);
  const scrollToReply = useRef(false);
  const [filter, setFilter] = useState<Filter>('All');
  const [impression, setImpression] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [rationale, setRationale] = useState('');
  const [plans, setPlans] = useState<string[]>([]);
  const [medicationChoice, setMedicationChoice] = useState('');
  const [highlight, setHighlight] = useState('');
  const [showReport, setShowReport] = useState(true);
  const [mobilePanel, setMobilePanel] = useState<'Patient' | 'Timeline' | 'Workspace'>('Timeline');
  const chatInput = useRef<HTMLTextAreaElement>(null);
  const mainHeading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (!scrollToReply.current) return;
    scrollToReply.current = false;
    const conversation = timeline.current;
    if (conversation) conversation.scrollTop = conversation.scrollHeight;
  }, [encounter,sending]);
  useEffect(()=>{
    if(!encounter) return;
    const key='preclinic.draft.'+encounter.id;
    try {
      if(encounter.status==='completed') sessionStorage.removeItem(key);
      else sessionStorage.setItem(key,JSON.stringify({historyId,testId,interpretationId,responseId,impression,diagnosis,rationale,plans,medicationChoice}));
    } catch { /* Storage can be disabled. Keep the form usable in memory. */ }
  },[encounter,historyId,testId,interpretationId,responseId,impression,diagnosis,rationale,plans,medicationChoice]);
  async function history() { const result = await request<Encounter[]>('/encounters'); setAttempts(result); return result; }
  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await request<Case[]>('/cases');
      const [nextBrief, account, saved] = await Promise.all([
        Promise.all(list.map(item => request<Brief>(`/cases/${item.id}/brief`))),
        request<{username: string | null}>('/auth/me'),
        request<Encounter[]>('/encounters'),
      ]);
      setCases(list);
      setBriefs(nextBrief);
      setUsername(account.username);
      setAttempts(saved);selectCase('');setCourse(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);
  useLayoutEffect(() => {
    const startup = document.getElementById('app-startup');
    if (!startup) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startup.remove();
      return;
    }
    startup.setAttribute('aria-hidden', 'true');
    startup.dataset.leaving = '';
    const timer = window.setTimeout(() => startup.remove(), 200);
    return () => { window.clearTimeout(timer); startup.remove(); };
  }, []);
  useEffect(() => { void loadWorkspace(); }, [loadWorkspace]);
  async function perform(action: () => Promise<void>) {
    setBusy(true); setError('');
    try { await action(); } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  async function changeAccount(action: 'register' | 'login' | 'logout') {
    await perform(async () => {
      const body = action === 'logout' ? undefined : { username: accountName, password };
      const result = await request<{ username: string | null }>(`/auth/${action}`, 'POST', body);
      setUsername(result.username);
      setEncounter(null);
      setAttempts([]);selectCase('');setCourse(true);
      setMessage('');
      setDiagnosis('');
      setRationale('');
      setPlans([]);
      setMedicationChoice('');
      setPassword('');
      setAccountName('');
      setView('library');
      await history();
    });
  }
  function openState(state: Encounter) {
    setCelebratedAttempt(undefined);
    setDissolvingMessage('');
    let draft:Record<string,unknown>={};
    try {
      const saved=JSON.parse(sessionStorage.getItem('preclinic.draft.'+state.id) || 'null');
      if(state.status!=='completed' && saved && typeof saved==='object') draft=saved;
    } catch { /* Ignore malformed or unavailable drafts. */ }
    const field=(key:string)=>typeof draft[key]==='string'?draft[key]:'';
    setHistoryId(field('historyId')); setTestId(field('testId')); setInterpretationId(field('interpretationId'));
    setResponseId(field('responseId')); setReviewWriting(false);
    setEncounter(state); setView('encounter'); setMessage(''); setImpression(field('impression'));
    setDiagnosis(field('diagnosis')); setRationale(field('rationale')); setMedicationChoice(field('medicationChoice'));
    setPlans(Array.isArray(draft.plans)?draft.plans.filter(id=>typeof id==='string'):[]);
    setTool(null); setTab('History'); setFilter('All'); setHighlight(''); setShowReport(true); setMobilePanel('Timeline');
    window.setTimeout(() => mainHeading.current?.focus(), 0);
  }
  function visitRoom(id: RoomId, focusTask = false) {
    const destination = clinicRooms.find(item => item.id === id)!;
    setTool(id === 'consult' ? 'interview' : id);
    setTab(destination.tab);
    setMobilePanel(id === 'consult' ? 'Timeline' : 'Workspace');
    if (focusTask) requestAnimationFrame(() => {
      if (id === 'consult') (chatInput.current ?? timelineHeading.current)?.focus();
      else workspaceHeading.current?.focus();
    });
  }
  async function start() {
    if (!brief) return;
    await perform(async () => {
      openState(await request<Encounter>('/encounters', 'POST', { caseId: brief.id, mode: view==="encounter"?encounter?.mode:launchMode }));
      await history();
    });
  }
  async function reopen(id: string) {
    await perform(async () => {
      const state = await request<Encounter>(`/encounters/${id}`);
      selectCase(state.caseId);
      openState(state);
    });
  }
  function clearMessage() {
    const animate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    setDissolvingMessage(animate ? message : '');
    setMessage('');
  }
  function toggleFavorite(caseId: string) {
    const next = favoriteCase === caseId ? null : caseId;
    setFavoriteCase(next);
    try {
      if (next) localStorage.setItem('preclinic.saved-case', next);
      else localStorage.removeItem('preclinic.saved-case');
      setToast(next ? 'Case saved on this device.' : 'Case removed from saved cases.');
    } catch {
      setToast(next ? 'Case saved for this session.' : 'Case removed from saved cases.');
    }
  }
  async function send(e: FormEvent) {
    e.preventDefault(); if (!message.trim() || !encounter) return;
    const text = message.trim();
    scrollToReply.current=true;
    setSending(true);
    await perform(async () => {
      const state = await request<Encounter>(`/encounters/${encounter.id}/chat`, 'POST', { message: text, clientMessageId: uid() });
      scrollToReply.current = true;
      setEncounter(state);
      clearMessage();
      setFilter(current => current === 'All' ? current : 'Conversation');
    });
    setSending(false);
  }
  async function takeAction(action: Brief['actions'][number],prediction?:string,traceReview?:TraceReview) {
    if (!encounter) return;
    await perform(async () => setEncounter(await request<Encounter>(`/encounters/${encounter.id}/actions`, 'POST', {
      type: action.kind, actionId: action.id, prediction, traceReview,
      impressionId: action.kind==='test' && action.available && !firstTest && impression ? impression : undefined, idempotencyKey: uid(), expectedRevision: encounter.revision,
    })));
  }
  async function submit(e: FormEvent) {
    e.preventDefault(); if (!encounter) return;
    await perform(async () => {
      const completed = await request<Encounter>(`/encounters/${encounter.id}/submit`, 'POST', {
        ...(modern ? {historyId,testId,interpretationId,responseId,reviewWriting} : {}), diagnosisId: diagnosis, rationale: rationale.trim(), planIds: medicationChoice ? [...plans, medicationChoice] : plans,
        idempotencyKey: uid(), expectedRevision: encounter.revision,
      });
      setEncounter(completed);
      if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) setCelebratedAttempt(completed.id);
      setShowReport(true);
      requestAnimationFrame(() => mainHeading.current?.focus());
      await history();
    });
  }
  function jump(id: string) {
    if (encounter?.status !== 'completed') setTool('interview');
    setCelebratedAttempt(undefined);
    setShowReport(false); setFilter('All'); setHighlight(id); setMobilePanel('Timeline');
    window.setTimeout(() => { const element = document.getElementById('event-' + id); const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; element?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' }); element?.focus({ preventScroll: true }); }, 50);
  }
  const complete = encounter?.status === 'completed';
  const report = encounter?.evaluation;
  const visibleEvents = (encounter?.events ?? []).filter(event => {
    if (event.id === highlight) return true;
    if (filter === 'Conversation') return event.type.includes('utterance') || event.type === 'encounter_started';
    if (filter === 'Tests & exams') return event.type.startsWith('test_') || event.type.startsWith('examination_');
    if (filter === 'Plan') return event.type === 'first_impression' || event.type === 'diagnosis_submitted' || event.type === 'plan_submitted';
    return event.type !== 'fact_disclosed';
  });
  const patientReplies = encounter?.events.filter(event => event.type === 'patient_utterance_final') ?? [];
  const findings = encounter?.events.filter(event => event.type === 'test_resulted' || event.type === 'examination_resulted') ?? [];
  const firstTest = findings.find(event=>event.type==='test_resulted');
  const firstImpression = encounter?.events.find(event=>event.type==='first_impression');
  const testOrders = findings.filter(event=>event.type==='test_resulted');
  const submittedDiagnosis = encounter?.events.find(event => event.type === 'diagnosis_submitted');
  const topics=new Map<string,string>();
  for (const fact of encounter?.events ?? []) {
    if(fact.type!=='fact_disclosed')continue;
    const reply=patientReplies.find(r=>fact.sourceEventIds?.includes(r.id));
    if(reply) {
      const topic=String(fact.payload.itemId);
      const labels:Record<string,string>={urinary_discomfort:'Urinary discomfort',timeline:'Timing',impact:'Daily life',bleeding:'Bleeding',medications:'Medicines',meds:'Medicines',diet:'Diet',redflags:'Other symptoms',pattern:'Symptom pattern',lead:'Initial clue',concern:'Concern',background:'Background'};
      const paired=encounter?.events.some(other=>other!==fact && other.type==='fact_disclosed' && other.sourceEventIds?.includes(reply.id));
      topics.set(topic,(paired?(labels[topic]??topic)+' — ':'')+eventText(reply));
    }
  }
  const concern=encounter?.events.find(e=>e.type==='patient_concern');
  const decision=encounter?.events.slice().reverse().find(e=>['decision_open','decision_followup','decision_closed'].includes(e.type));
  const pendingDecision=decision && decision.type!=='decision_closed';
  function decisionPanel() {
    if(!decision || complete)return null;
    const callback=decision.payload.stage==='callback';
    const options=(decision.payload.options ?? []) as {id:string;label:string}[];
    return <section className="case-decision" aria-live="polite">
      <strong>{decision.type==='decision_closed' ? 'Handoff outcome' : decision.type==='decision_open' ? 'A question before you leave' : callback ? 'Later that day · Patient callback' : 'Agree on the next step'}</strong>
      {callback && <p><small>Earlier · {String(decision.payload.prior)}</small></p>}
      <p>{callback ? '“'+eventText(decision)+'”' : eventText(decision)}</p>
      {Boolean(decision.payload.task) && <p>{String(decision.payload.task)}</p>}
      {options.map(option=><button type="button" key={option.id} className="secondary" disabled={busy}
        onClick={()=>void takeAction({...option,kind:'decision',available:true})}>{option.label}</button>)}
    </section>;
  }
  const question=encounter?.events.find(e=>e.type==='patient_question');
  const distinctWords=new Set(rationale.toLowerCase().match(/[a-z0-9]+/g)).size;
  const progress = {
    interview: topics.size >= (modern?2:1),
    exam: findings.some(event => event.type === 'examination_resulted'),
    tests: findings.some(event => event.type === 'test_resulted'),
    plan: Boolean(!pendingDecision && diagnosis && rationale.trim() && plans.length && (!modern || (historyId && testId && interpretationId && responseId && distinctWords>=8))),
  };
  const missing = [!progress.interview && (modern?'two different history details':'a history detail'), !progress.exam && 'an exam finding', !progress.tests && 'a test result'].filter(Boolean);
  const needsEvidence = (modern || brief?.id !== 'fatigue-01') && missing.length > 0;
  // Coaching can recommend more evidence than the minimum needed to submit.
  const alex=brief?.id==='fatigue-01';
  const jordan=brief?.id==='breathing-01';
  const hasOrder=(id:string)=>testOrders.some(t=>t.payload.itemId===id);
  const interviewTip=!topics.has('timeline')?'Choose Onset to ask when this started.':
    alex&&!topics.has('bleeding')?'Ask about bleeding. It can help explain why someone feels tired.':
    jordan&&!topics.has('pattern')?(topics.has('lead')?'Follow up on activity. Ask what triggers the cough.':'Ask about other symptoms, then follow up on what brings them on.'):'';
  const labTip=alex?(!hasOrder('cbc')?'Request a complete blood count to check oxygen-carrying capacity and red cell size.':
    !hasOrder('ferritin')?'The blood count shows small red cells. Request serum ferritin to check iron reserves.':''):
    jordan&&!hasOrder('spirometry')?'Look for the test that compares airflow before and after medicine.':'';
  const examTip=jordan&&!findings.some(t=>t.payload.itemId==='chest')?'Listen to the lungs. Compare what you hear with the symptoms during training.':'';
  const coaching=guided && modern;
  const route=coaching?{...progress,interview:progress.interview&&!interviewTip,exam:progress.exam&&!examTip,tests:progress.tests&&!labTip}:progress;
  const nextRoom=!route.interview?'Consultation':!route.exam?'Examination':!route.tests?'Diagnostics':'Care Planning';
  const prompts = [
    ['timeline','When did this start?','Onset'],

    ...(brief?.id==='fatigue-01' ? [['bleeding','Have you noticed any bleeding?','Bleeding']] :
      [...(topics.has('lead') ? [['pattern',brief?.id==='breathing-01'?'What triggers the cough?':brief?.id==='sleep-01'?'Have you been more thirsty?':'Do you feel cold indoors?','Follow up']] : [['lead','Have you noticed any other symptoms?','Other symptoms']]),['background','Tell me about your medical history.','History']]),
    ['impact','How does this affect your daily life?','Daily life'],
  ].filter(([id]) => !(id==='lead' && topics.has('pattern')) && !encounter?.events.some(event=>event.type==='fact_disclosed' && event.payload.itemId===id));
  function suggest(question: string) {
    setMessage(question);
    chatInput.current?.focus();
  }
  function panels() {
    if (!brief || !encounter) return null;
    return <><div className="mobile-switch" aria-label="Encounter panels">{(['Patient', 'Timeline', 'Workspace'] as const).map(panel => <button className={mobilePanel === panel ? 'active' : ''} key={panel} onClick={() => setMobilePanel(panel)}>{panel === 'Timeline' ? 'Conversation' : panel === 'Workspace' ? 'Clinical tools' : 'Patient chart'}</button>)}</div>
          <div className={'workstation' + (!complete ? ' simulation-workstation tool-' + tool : '')}><aside className={'patient-panel panel ' + (mobilePanel === 'Patient' ? 'mobile-visible' : '')}><div className="patient-portrait case-patient-photo" aria-hidden="true"/><div className="patient-details"><h2>{String(brief.opening.name)}</h2><p>{String(brief.opening.age)} years · Outpatient visit</p><blockquote>“{String(brief.opening.complaint)}”</blockquote><h3>Arrival observations</h3><ul className="vitals">{(brief.opening.vitals as string[]).map(v => <li key={v}>{v}</li>)}</ul>{!complete && <><h3>History recorded</h3>{patientReplies.length ? <ul className="chart-evidence">{patientReplies.map(event => <li key={event.id}><button onClick={() => jump(event.id)}>{eventText(event)}</button></li>)}</ul> : <p>No interview responses yet.</p>}
            <h3>Exam and test findings</h3><Findings events={findings} brief={brief} onSource={jump}/>{tab === 'Assessment' && <button className="secondary" onClick={() => visitRoom('plan', true)}>Return to assessment</button>}</>}</div></aside>
          <section className={'timeline-panel panel ' + (mobilePanel === 'Timeline' ? 'mobile-visible' : '')} aria-label="Encounter timeline"><div className="panel-heading"><h2 ref={timelineHeading} tabIndex={-1}>{complete ? 'Encounter replay' : 'Interview with ' + String(brief.opening.name).split(' ')[0]}</h2><ParticipantAvatars patient={String(brief.opening.name)}/></div><div className="timeline-filters" aria-label="Timeline filters">{(['All', 'Conversation', 'Tests & exams', 'Plan'] as Filter[]).map(f => <button key={f} aria-pressed={filter === f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div><div ref={timeline} className="timeline" aria-live="polite" aria-relevant="additions">{visibleEvents.length ? visibleEvents.map(event => <div key={event.id} id={'event-' + event.id} tabIndex={-1} className={`timeline-event ${event.actor} ${highlight === event.id ? 'highlighted' : ''}`}><div className="event-meta"><span>{event.type === 'encounter_started' ? 'Opening presentation' : event.actor === 'learner' ? 'You' : event.actor === 'patient' ? String(brief.opening.name).split(' ')[0] : event.type.replaceAll('_', ' ')}</span><time dateTime={event.timestamp}>{time(event.timestamp)}</time></div><p>{eventText(event)}</p>{Boolean(event.payload.status) && <span className="event-status">{String(event.payload.status)}</span>}</div>) : <p className="empty-filter">No events in this category yet.</p>}
            {sending && <div className="timeline-event patient" role="status"><p>{String(brief.opening.name).split(' ')[0]} is thinking…</p></div>}
          </div>{!complete && <form className="chat-composer" onSubmit={e => void send(e)}><label htmlFor="patient-question">Ask your patient</label>{guided && prompts.length>0 && <div className="question-starters">
            {prompts.slice(0,2).map(([id,question,label])=><button key={id} type="button" disabled={busy} onClick={()=>suggest(question)}>{label}</button>)}
          </div>}<div className="motion-composer-field">
            <textarea id="patient-question" ref={chatInput} onKeyDown={event=>{
              if(event.key==='Enter' && !event.shiftKey && !event.nativeEvent.isComposing && window.matchMedia('(pointer:fine)').matches){
                event.preventDefault();
                if(message.trim() && !busy) event.currentTarget.form?.requestSubmit();
              }
            }} value={message} maxLength={2000} disabled={busy} onChange={e => setMessage(e.target.value)} placeholder="Type a question in your own words…" rows={3}/>
            {dissolvingMessage && <span className="motion-dissolve" aria-hidden="true" onAnimationEnd={() => setDissolvingMessage('')}>{dissolvingMessage}</span>}
            {message && <button className="motion-clear" type="button" disabled={busy} onClick={() => { clearMessage(); chatInput.current?.focus(); }}>Clear</button>}
          </div><div><span>Synthetic training only — do not enter real patient information</span><button className="primary" disabled={busy || !message.trim()}><StateLabel text={busy ? 'Working…' : 'Send question'} waiting={busy}/></button></div></form>}</section>
          <aside className={'action-panel panel ' + (mobilePanel === 'Workspace' ? 'mobile-visible' : '')}><div className="panel-heading"><h2 ref={workspaceHeading} tabIndex={-1}>{complete ? 'Clinical workspace' : tool === 'exam' ? 'Examination Bay' : tool === 'lab' ? 'Diagnostics Lab' : 'Care Planning Office'}</h2></div><div hidden={!complete} className="workspace-tabs" aria-label="Action categories">{(['History', 'Examination', 'Tests', 'Assessment'] as const).map(t => <button key={t} aria-pressed={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}</div><div className="workspace-content">{tab === 'History' ? <><p className="eyebrow">THE PATIENT'S STORY</p><h3>Begin with an open question.</h3><p>Use the conversation to explore the presentation, history, and patient’s concerns. The patient can only share information authored for this case.</p><div className="quiet-note"><strong>Practice mode</strong><p>No hints or answer key are shown during the encounter. Feedback becomes available after you submit.</p></div><h3>Information disclosed</h3><p>{encounter.events.filter(e => e.type === 'fact_disclosed').length ? `${new Set(encounter.events.filter(e => e.type === 'fact_disclosed').map(e => e.payload.itemId)).size} authored history topics explored. Review the conversation for the patient’s words.` : 'No history topics disclosed yet.'}</p></> : tab === 'Tests' || tab === 'Examination' ? <><p className="workspace-note">{tab === 'Tests' ? 'Request a test that helps distinguish your working possibilities.' : 'Select an examination to record a finding.'}</p>
            {modern && tab==='Tests' && !complete && <p className="workspace-note">Choose selectively. Ordering every available test lowers your focus score.{encounter.mode==='independent' && ' Your first test counts toward focus.'}{challenge && ' Challenge allows no extra tests for full credit.'}</p>}
            {tab==='Tests' && !complete && !firstTest && <div className="pretest">
              <label htmlFor="impression">What seems most likely so far?</label>
              <select id="impression" value={impression} disabled={busy} onChange={e=>setImpression(e.target.value)}>
                <option value="">Skip this prediction</option>
                {diagnoses.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}
              </select>
              <small>Your first test saves this prediction. Revising it costs no points.</small>
            </div>}
            {tab==='Tests' && firstTest && <div className="pretest">
              {concern && <blockquote>“{eventText(concern)}” — {String(brief.opening.name)}</blockquote>}
              {firstImpression && <strong>{eventText(firstImpression)}</strong>}
              <span>{testOrders.length} of {brief.actions.filter(a=>a.kind==='test' && a.available).length} available tests reviewed</span>
              {guided && <span>Which possibility does this result make less likely? Order another test if you still need evidence.</span>}
            </div>}
            {(decision?.type==='decision_open' || (guided && pendingDecision)) && decisionPanel()}{brief.actions.filter(a => a.kind === (tab === 'Tests' ? 'test' : 'examination')).map(action => { const result = encounter.events.find(e => (e.type === action.kind + '_resulted' || e.type === action.kind + '_unavailable') && e.payload.itemId === action.id); return <article className="order-card" key={action.id}><h3>{action.label}</h3>{guided && !complete && <ActionHelp id={action.id} available={action.available}/>}{result ? <><span className={result.payload.status === 'unavailable' ? 'draft-tag' : 'teal-tag motion-result'}>{result.payload.status !== 'unavailable' && <SuccessCheck/>}{String(result.payload.status)}</span><p>{eventText(result)}</p><Comparison result={result}/>{!!result.payload.traceReview&&<TraceSummary review={result.payload.traceReview as TraceReview}/>}{!result.payload.forecast && coaching && alex && result.type==='test_resulted' && (action.id==='cbc'||action.id==='ferritin') && <p className="result-meaning"><strong>Reading this result</strong> · {action.id==='cbc'?'In this case, hemoglobin and average red cell size (MCV) are both low. Compare them with the iron storage test.':'This ferritin value points to low iron reserves. Which history detail could help explain that finding?'}</p>}<button className="quiet" onClick={() => jump(result.id)}>Find in timeline</button></> : action.predictions?.length && !complete ? <Forecast choices={action.predictions} busy={busy} breathing={action.id==='spirometry'} guided={guided} request={(value,review)=>void takeAction(action,value,review)}/> : <><p>{action.available ? 'Available · Authored result' : 'Unavailable · Not authored'}</p><button className="secondary" disabled={busy || complete} onClick={() => void takeAction(action)}>{action.available ? 'Request' : 'Record unavailable'}</button></>}</article>; })}</> : complete ? <><h3>Submission is saved.</h3>{encounter.events.filter(e => e.type === 'diagnosis_submitted' || e.type === 'plan_submitted').map(e => <div className="submitted-plan" key={e.id}><strong>{e.type === 'diagnosis_submitted' ? 'Working diagnosis & rationale' : 'Plan'}</strong>{e.type === 'diagnosis_submitted' && <p>{diagnoses.find(d => d.id === e.payload.itemId)?.label}</p>}<p>{eventText(e)}</p></div>)}<button className="primary" onClick={() => setShowReport(true)}>View debrief</button></> : <form className="assessment-form" onSubmit={e => void submit(e)}>{decisionPanel()}<details className="assessment-evidence motion-evidence"><summary><span className="motion-plus" aria-hidden="true"><i/></span>Evidence to use in your rationale</summary>
             <p>{patientReplies.length} patient {patientReplies.length === 1 ? 'response' : 'responses'} recorded.</p>
             {patientReplies.length>0 && <button type="button" className="quiet" onClick={()=>setTool('chart')}>Read interview notes in the chart</button>}
             <Findings events={findings} brief={brief} onSource={jump}/>
          </details><label htmlFor="diagnosis">Working diagnosis</label><select id="diagnosis" required value={diagnosis} disabled={busy} onChange={e => setDiagnosis(e.target.value)}><option value="">Choose an assessment</option>{diagnoses.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}</select> {modern && <fieldset className="reasoning-fields" disabled={busy}>
            <legend>Build your case</legend>
            <label htmlFor="support-history">Which history detail matters most?</label>
            <select required id="support-history" value={historyId} onChange={e=>setHistoryId(e.target.value)}><option value="">Choose a patient answer</option>{Array.from(topics,([id,text])=><option key={id} value={id}>{text}</option>)}</select>
            {historyId && <p>{topics.get(historyId)}</p>}
            <label htmlFor="support-test">Which test supports your assessment?</label>
            <select required id="support-test" value={testId} onChange={e=>setTestId(e.target.value)}><option value="">Choose a result</option>{testOrders.map(t=><option key={t.id} value={String(t.payload.itemId)}>{brief.actions.find(a=>a.id===t.payload.itemId)?.label}</option>)}</select>
            {testId && <p>{eventText(testOrders.find(t=>t.payload.itemId===testId)!)}</p>}
            <label htmlFor="interpretation">How do you interpret the results?</label>
            <select required id="interpretation" value={interpretationId} onChange={e=>setInterpretationId(e.target.value)}><option value="">Choose an interpretation</option>{brief.interpretations.map(i=><option key={i.id} value={i.id}>{i.label}</option>)}</select>
          </fieldset>}
          <label htmlFor="rationale">Your rationale</label>
          {challenge && brief.id==='energy-02' && <small>Explain how both measurements differ from their reference ranges and why that pattern supports your choice.</small>}
          {modern && guided && <small role="status">{distinctWords} different words · {distinctWords<8?'Add '+(8-distinctWords)+' more':'Minimum length reached'}</small>}
          {modern && <small>Use at least eight distinct words. Explain the direction of the result and why it supports your diagnosis.</small>}<textarea id="rationale" required maxLength={2000} rows={4} value={rationale} disabled={busy} onChange={e => setRationale(e.target.value)} placeholder="Name the symptom, the measured change and the diagnosis it supports…"/>  {modern && <label className="checkbox-label"><input type="checkbox" checked={reviewWriting} onChange={e=>setReviewWriting(e.target.checked)}/><span>Use Groq to review my explanation. Sends the simulated findings and rationale for grading. Do not include personal information.</span></label>}
          {modern && question && <fieldset className="reasoning-fields" disabled={busy}><legend>Respond to {String(brief.opening.name).split(' ')[0]}</legend>
            <blockquote>“{eventText(question)}”</blockquote>
            <select aria-label="Patient response" required value={responseId} onChange={e=>setResponseId(e.target.value)}>
            <option value="">Choose your response</option>
            <option value="wait">Wait for symptoms to become more frequent before arranging review.</option>
            <option value="review">Explain what remains uncertain and agree on a follow-up visit.</option>
            <option value="reassure">Reassure them that no further assessment is needed.</option>
            </select></fieldset>}
            {(!modern || (diagnosis && !needsEvidence)) && <><fieldset disabled={busy}><legend>Management & disposition</legend>{brief.plans.map(plan => <label className="checkbox-label" key={plan.id}><input type="checkbox" checked={plans.includes(plan.id)} onChange={e => setPlans(!e.target.checked ? plans.filter(p => p !== plan.id) : plan.id==='dismiss' ? [plan.id] : [...plans.filter(p=>p!=='dismiss'),plan.id])}/><span>{plan.label}</span></label>)}</fieldset>
            {!!brief.medicationChoices?.length && <fieldset disabled={busy} aria-describedby="medication-choice-note">
              <legend>Simulated medication choice <small>(optional)</small></legend>
              <p id="medication-choice-note">Draft training only. Choose one option to discuss with your supervisor. A conflicting choice triggers a safety review.</p>
              <label className="checkbox-label">
                <input type="radio" name="medication-choice" value="" checked={!medicationChoice} onChange={() => setMedicationChoice('')}/>
                <span>Skip this choice</span>
              </label>
              {brief.medicationChoices.map(option => <label className="checkbox-label" key={option.id}>
                <input type="radio" name="medication-choice" value={option.id} checked={medicationChoice === option.id} onChange={() => setMedicationChoice(option.id)}/>
                <span>{option.label}</span>
              </label>)}
            </fieldset>}
            </>}
            {needsEvidence && <p role="status">Before submitting, collect {missing.join(', ')}. Your plan will stay here while you visit other rooms.</p>}
            <p className="form-footnote">Submitting ends this attempt. You can revisit the saved record or start a fresh attempt.</p><button className="primary" disabled={busy || pendingDecision || needsEvidence || (guided && modern && distinctWords<8) || (modern && !(historyId && testId && interpretationId && responseId)) || !diagnosis || !rationale.trim() || !plans.length}><StateLabel text={busy ? 'Preparing debrief…' : 'Complete encounter & debrief'} waiting={busy}/></button></form>}</div></aside></div></>;
  }
  return <div data-case={brief?.id} className={`app-shell clinic-redesign studio${view === 'encounter' && !complete ? ' is-live' : ''}`}>
    <a className="skip-to-content" href="#main-content">Skip to main content</a>
    <header className="rail">
      <a className="brand" href="#library" onClick={e => { e.preventDefault(); showCourse(); }}><svg className="clinic-symbol" viewBox="0 0 34 34" aria-hidden="true">
        <path fill="currentColor" d="M1 6Q9 5 16 10V31Q9 26 1 27ZM33 6Q25 5 18 10V31Q25 26 33 27Z"/>
        <path stroke="var(--sheet)" strokeWidth="3.5" d="M17 11V24M10.5 17.5H23.5"/>
      </svg><span>PreClinic</span></a>
      <nav aria-label="Main navigation">
        <button aria-current={view === 'library' ? 'page' : undefined} className="nav-item" onClick={showCourse}>Course</button>
        <button aria-current={view === 'history' ? 'page' : undefined} className="nav-item" onClick={() => { setView('history'); void perform(async () => { await history(); }); }}>My attempts</button>
        {encounter && <button aria-current={view === 'encounter' ? 'page' : undefined} className="nav-item" onClick={() => setView('encounter')}>Encounter</button>}
        <button aria-current={view === 'account' && !registering ? 'page' : undefined} className="nav-item auth-link" disabled={busy} onClick={() => {setError('');setRegistering(false);setPassword('');setView('account');}}>{username ? 'Account' : 'Log in'}</button>
        {!username && <button aria-current={view === 'account' && registering ? 'page' : undefined} className="nav-item auth-link" disabled={busy} onClick={() => {setError('');setRegistering(true);setPassword('');setView('account');}}>Sign up</button>}
      </nav>

    </header>
    <div className="main-shell">

      <main id="main-content" tabIndex={-1}>
        <div className="training-label">Simulation only · Not for patient care</div>
        {error && !(view === 'encounter' && !complete && tool) && <div className="error-banner" role="alert"><div><strong>Something went wrong.</strong><p>{error}</p></div><button onClick={() => void perform(async () => { if (encounter && view === 'encounter') setEncounter(await request<Encounter>(`/encounters/${encounter.id}`)); else await loadWorkspace(); })}>Try again</button></div>}
        {loading ? <CaseLoader/> : view === 'account' ? <section className="account-card">
          <h1>{username ? 'Your account' : registering ? 'Create account' : 'Log in'}</h1>
          {username ? <><p>Signed in as <strong>{username}</strong>. Your account keeps your saved practice attempts.</p><button className="secondary" disabled={busy} onClick={() => void changeAccount('logout')}>Sign out</button></> :
            <form onSubmit={e => {e.preventDefault();void changeAccount(registering ? 'register' : 'login');}}>
              <p>Use an account to reopen your saved attempts after signing in again.</p>
              <label htmlFor="account-name">Username</label>
              <input id="account-name" autoComplete="username" required minLength={3} maxLength={32} value={accountName} onChange={e => setAccountName(e.target.value)} disabled={busy}/>
              <label htmlFor="account-password">Password</label>
              <input id="account-password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} required minLength={8} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} disabled={busy}/>
              <div className="account-actions"><button className="primary" disabled={busy}>{registering ? 'Create account' : 'Log in'}</button>
                <button className="quiet" type="button" disabled={busy} onClick={() => {setRegistering(!registering);setPassword('');setError('');}}>{registering ? 'Back to log in' : 'Create an account'}</button></div>
            </form>}
          </section> : view === 'library' ? <>
          <div className="course-edition">
          <div className="course-bar">
            <div><h2>{course?'Clinical reasoning':'Free practice'}</h2>
              {course && <span>{unlocked===records.length?'Course complete':unlocked+' of '+records.length+' lessons complete'}</span>}</div>
            <ShiftDesk/>
            <button className="secondary" disabled={busy} onClick={()=>{if(course){selectCase(lesson.id);setLevel('practice');setCourse(false)}else showCourse()}}>{course?'Free practice':'Back to course'}</button>
          </div>
          <div className="course-spread">
          <div className="course-index">
          <h3>{course?'Lessons':'Patients'}</h3>
          {course?<ol className="course-path" aria-label="Course lessons">
            {records.map((r,i)=><li key={r.id}><button disabled={busy||i>unlocked} aria-current={i===lessonIndex?'step':undefined} onClick={()=>selectCase(r.id)}>
              <span className="lesson-number">{i<unlocked?'✓':String(i+1).padStart(2,'0')}</span>
              <span><strong>{r.skill}</strong><small>{r.level} · {i>unlocked?'Locked':i<unlocked?'Completed':r.best!==null?'Best '+r.best+'%':'Up next'}</small></span>
            </button></li>)}
          </ol>:<div className="case-roster" role="group" aria-label="Choose a patient">
            {briefs.map(item => <button key={item.id} disabled={busy} aria-pressed={brief?.id===item.id} onClick={() => selectCase(item.id)}>
              <strong>{String(item.opening.name)}</strong><span>{item.title}</span>
              <small>{attempts.some(a=>a.caseId===item.id && a.status==='active') ? 'In progress' : attempts.some(a=>a.caseId===item.id) ? 'Completed' : item.estimatedMinutes+' min'}</small>
            </button>)}
          </div>}
          </div>
          {brief ? <article key={brief.id} className="case-launch motion-reveal">
            <figure className="patient-plate">
              <CasePortrait/>
              <figcaption><strong>{String(brief.opening.name)}</strong><span>{String(brief.opening.age)} years old</span></figcaption>
            </figure>
            <div className="case-launch-copy">
              <p className="case-kicker">{brief.setting}<span>{brief.estimatedMinutes} min</span></p>
              <h1 ref={mainHeading} tabIndex={-1}>{brief.title}</h1>
              <blockquote>“{String(brief.opening.complaint)}”</blockquote>
              <details className="arrival-vitals"><summary>Arrival observations</summary>
                {(brief.opening.vitals as string[]).map(v=><span key={v}>{v}</span>)}
              </details>
              {course?<div className="lesson-brief">
                <strong>Lesson {lessonIndex+1} · {lesson.mode==='practice'?'Guided':lesson.mode==='independent'?'Independent':'Challenge'}</strong>
                <p>{lesson.task}</p>
                {lesson.required.length>0 && <p className="skill-targets"><strong>Pass requirements</strong> · {lessonGoals(lesson)}</p>}
                <small>{lesson.goal?'Score '+lesson.goal+'% or higher':'Finish the visit'} to {lessonIndex===lessons.length-1?'complete the course.':'unlock lesson '+(lessonIndex+2)+'.'}</small>
              </div>:<fieldset className="practice-mode">
                <legend>Practice mode</legend>
                <div>{[['practice','Guided'],['independent','Independent'],['challenge','Challenge']].map(([id,label])=>
                  <label key={id}><input type="radio" name="guidance" checked={level===id} onChange={()=>setLevel(id)}/><span>{label}</span></label>)}</div>
                <p>{guided ? 'Step-by-step directions, question starters and plain-language explanations in every room.' : level==='challenge' ? 'An extra diagnostic alternative, no prompts and stricter test selection.' : 'Choose your own route and interview without prompts.'}</p>
              </fieldset>}
              <div className="case-launch-actions">
                <button className="primary" disabled={busy} onClick={() => void (course && resume?reopen(resume.id):start())}><StateLabel text={busy ? 'Starting…' : course ? (resume?'Resume lesson':lessonIndex<unlocked?'Replay lesson':'Start lesson'):'Start simulation'} waiting={busy}/><span className="launch-arrow" aria-hidden="true">→</span></button>
                <button className="motion-favorite" type="button" aria-label="Save case" title="Save case" aria-pressed={favoriteCase === brief.id}
                  onClick={() => toggleFavorite(brief.id)}>
                  <svg width="20" height="22" aria-hidden="true" viewBox="0 0 20 22" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill={favoriteCase===brief.id?'currentColor':'none'}><path d="M4 3h12v16l-6-4-6 4z"/></svg>
                </button>
                {resume && <button className="secondary" disabled={busy} onClick={()=>void (course?start():reopen(resume.id))}>{course?'Start over':'Resume last attempt'}</button>}
              </div>

            </div>
          </article> : <section className="empty"><h1 ref={mainHeading} tabIndex={-1}>Case library</h1><p>No case is available right now.</p></section>}
          </div>
          {brief && <section id="learning-objectives" className="case-objectives" aria-label="Learning objectives">
            <div className="case-objectives-heading"><h2>What you’ll practice</h2><p>Draft case · Pending clinical review</p></div>
            <ul>{brief.learningObjectives.map(goal => <li key={goal}>{goal}</li>)}</ul>
          </section>}
          </div>

        </> : view === 'history' ? <><div className="page-heading"><p className="eyebrow">Practice record</p><h1 ref={mainHeading} tabIndex={-1}>My attempts</h1><p>{username ? 'Saved to your account.' : 'Guest attempts are saved in this browser session.'}</p></div><div className="attempt-list">{attempts.length ? attempts.map(attempt => <article className="attempt-card" key={attempt.id}><div><span className="eyebrow">{attempt.mode==='practice'?'Guided':attempt.mode==='challenge'?'Challenge':'Independent'} · {String(briefs.find(b=>b.id===attempt.caseId)?.opening.name ?? 'Patient visit')}</span><h2>{cases.find(c => c.id === attempt.caseId)?.title ?? attempt.caseId}</h2><p>{dateTime(attempt.createdAt)}{attempt.evaluation?.score!=null?' · '+attempt.evaluation.score+'%':''}</p></div><span className={attempt.status === 'completed' ? 'teal-tag' : 'draft-tag'}>{attempt.status}</span><div className="attempt-buttons"><button className="secondary" disabled={busy} onClick={() => void reopen(attempt.id)}>{attempt.status === 'completed' ? 'View debrief' : 'Resume'}</button><button className="quiet danger" disabled={busy} onClick={() => { if (window.confirm('Delete this synthetic attempt and its event history? This cannot be undone.')) void perform(async () => { await request(`/encounters/${attempt.id}`, 'DELETE'); if (encounter?.id === attempt.id) setEncounter(null); await history(); }); }}>Delete</button></div></article>) : <div className="empty"><h2>Your practice record starts here.</h2><p>Complete or begin an encounter to see it saved here.</p><button className="primary" onClick={() => setView('library')}>Explore the case</button></div>}</div></> : encounter && brief ? <>
          <div className="encounter-heading"><div><p className="eyebrow">{complete ? 'Completed practice' : brief.setting}</p><h1 ref={mainHeading} tabIndex={-1}>{complete && showReport ? 'Encounter debrief' : brief.title}
            {complete && showReport && celebratedAttempt === encounter.id && <CompletionBurst key={encounter.id} onDone={() => setCelebratedAttempt(undefined)}/>}
          </h1><p>{String(brief.opening.name)} · Age {String(brief.opening.age)} <span className="dot-separator">·</span> Draft case</p></div><div className="heading-buttons">{complete && <button className="primary" onClick={showCourse}>{unlocked===records.length?'Course complete':records[unlocked].id===brief.id?'Review lesson':'Continue course'}</button>}{complete && <button className="secondary" onClick={() => {
            if (showReport) {
              setMobilePanel('Timeline');
              setCelebratedAttempt(undefined);
            }
            setShowReport(!showReport);
          }}><span className="motion-direction" key={String(showReport)} aria-hidden="true">{showReport ? '↻' : '←'}</span><StateLabel text={showReport ? 'Open replay' : 'View debrief'}/></button>}<button className="secondary" disabled={busy} onClick={() => void start()}>{complete ? 'Try again' : 'New attempt'}</button></div></div>
          {complete && report && showReport ? <div className="report-layout motion-reveal"><div className="report-main"><PatientView key={encounter.id} encounter={encounter} name={String(brief.opening.name)}/><ReturnVisit key={encounter.id} id={encounter.id} caseId={encounter.caseId} name={String(brief.opening.name)} prior={submittedDiagnosis?eventText(submittedDiagnosis):''}/><div className="course-feedback">
              {gaps.length>0 && <p><strong>For course credit on this case</strong> · {gaps.join(' · ')}</p>}
              <strong>{unlocked===records.length?'You completed all four lessons':('Lesson '+(unlocked+1)+' · '+records[unlocked].skill)}</strong>
              <p>{unlocked===records.length?'Replay any lesson to improve your best score.':records[unlocked].id===brief.id ?
                'To advance, '+(records[unlocked].goal?'score at least '+records[unlocked].goal+'%':'finish the visit')+' in '+(records[unlocked].mode==='practice'?'Guided':records[unlocked].mode==='challenge'?'Challenge':'Independent')+' mode or higher. Review the feedback below before retrying.':
                records[unlocked].task}</p>
              <button className="secondary" onClick={showCourse}>View course</button>
            </div><div className="report-notice"><strong>Draft feedback</strong><p>{guided?'Start with one missed item. Open its evidence link to see the exact moment in your visit. Use Open replay to review your decisions, then Try again to practice a different approach.':'Evidence and writing are checked separately. See the reasoning section for the review method.'}</p></div>{submittedDiagnosis && <section className="debrief-reasoning">
            <h2>Review your reasoning</h2>{decision?.type==='decision_closed' && <p><strong>Handoff outcome</strong> {eventText(decision)}</p>}
            {modern && <p><strong>Supervisor feedback</strong> {report.criteria.find(c=>c.criterionId==='safety')?.explanation}</p>}
            <p><strong>{diagnoses.find(item => item.id === submittedDiagnosis.payload.itemId)?.label ?? 'Working diagnosis'}</strong></p>
            <p>{eventText(submittedDiagnosis)}</p>
            <h3>Recorded exam and test findings</h3>
            <Findings events={findings} brief={brief} onSource={jump}/>
            <h3>Your testing decisions</h3>
            {testOrders.filter(r=>r.payload.forecast).map(r=><div key={r.id}><strong>{brief.actions.find(a=>a.id===r.payload.itemId)?.label}</strong><Comparison result={r} review/>{!!r.payload.traceReview&&<TraceSummary review={r.payload.traceReview as TraceReview}/>}</div>)}
            {firstImpression && <p>{eventText(firstImpression)}. {firstImpression.payload.itemId===submittedDiagnosis.payload.itemId
              ? 'You kept your initial assessment. Which result made the strongest case for it?'
              : 'You changed your assessment. Which finding changed your mind?'}</p>}
            <TestReview encounter={encounter} brief={brief} onSource={jump}/>
          </section>}<div className="section-heading"><h2>Encounter findings</h2><span className="subtle-tag">Rubric {report.rubricVersion}</span></div><div className="criteria-list">{report.criteria.map(criterion => <article className="criterion" key={criterion.criterionId}><div className="criterion-header"><div><span className="eyebrow">{criterion.domain}</span><h3>{criterion.label}</h3></div><span className={'verdict verdict-' + criterion.verdict}>{criterion.verdict.replaceAll('_', ' ')}</span></div>{criterion.criterionId === 'diagnosis' && <p>{criterion.explanation.replace(/^.*?Authored working diagnosis: /, 'The case’s working diagnosis is ')}</p>}
      {['safety','reasoning','focus'].includes(criterion.criterionId) && <p>{criterion.explanation}</p>}
      {criterion.verdict === 'not_observable' && <p>Communication quality is outside this case’s scoring rules.</p>}
      {criterion.evidenceReferences.length > 0 ? <div className="evidence-links">{criterion.evidenceReferences.map((ref, index) => <button key={ref.eventId + index} onClick={() => jump(ref.eventId)}><span aria-hidden="true">⌕</span> {ref.exactQuote ? `“${ref.exactQuote}”` : 'View evidence in replay'}</button>)}</div> : <p className="no-evidence">{criterion.verdict === 'not_observable' ? 'Excluded from the summary count.' : 'No matching action was recorded.'}</p>}</article>)}</div></div><aside className="report-sidebar"><div className="summary-card"><h2>Review summary</h2>{modern && <><strong className="case-score">{report.score}%</strong><p>Weighted score. Safety, diagnosis, reasoning and test selection can limit the total.</p></>}<div className="score motion-score">{report.criteria.filter(item => item.verdict === 'met').length}<span> / {report.criteria.filter(item => item.verdict !== 'not_observable').length}</span></div><p>Assessable criteria met</p><div className="coverage"><span>Evidence coverage</span><strong>{Math.round(report.coverage * 100)}%</strong></div><div className="coverage-bar"><span style={{ width: `${report.coverage * 100}%` }}/></div><small>Coverage shows how much of the rubric could be assessed.</small></div><div className="next-steps"><h2>Next steps</h2>{report.nextSteps.length ? report.nextSteps.map((id, i) => <p key={id}><span>{i + 1}</span>{report.criteria.find(c => c.criterionId === id)?.label}</p>) : <p>Review the evidence for each finding in the encounter replay.</p>}<button className="primary" disabled={busy} onClick={() => void start()}>Start a fresh attempt</button></div><p className="provenance">Draft case · Pending clinical review</p></aside></div> : <>
          {complete ? panels() :
            <div ref={floor} tabIndex={-1}>
              <Suspense fallback={<CaseLoader encounter/>}>
                <WalkableClinic key={encounter.id} encounterId={encounter.id} patient={String(brief.opening.name)}
                  onTask={destination => visitRoom(destination, true)}
                  onBack={() => setTool(null)}
                  onChart={() => setTool('chart')}
                  chartOpen={tool === 'chart'}
                  toolOpen={tool !== null}
                  guided={guided} progress={route}>
                    {guided && tool && <VisitGuide key={tool} tool={tool} name={String(brief.opening.name).split(' ')[0]}
                      modern={modern} count={topics.size} replies={patientReplies.length} exam={progress.exam} tests={progress.tests}
                      next={nextRoom} pending={!!pendingDecision} followup={decision?.type==='decision_followup'}
                      interviewTip={coaching?interviewTip:''} examTip={coaching?examTip:''} labTip={coaching?labTip:''}
                      prompt={prompts[0]?.[1]} missing={needsEvidence?missing.filter((m):m is string=>!!m):[]}
                      diagnosis={diagnosis} history={historyId} test={testId} interpretation={interpretationId}
                      rationale={rationale} response={responseId} plans={plans.length}/>}
                  <div className="simulation-tool-content" aria-label="Patient station">
                    {error && <p className="simulation-error" role="alert">{error}</p>}
                    {panels()}
                  </div>
                </WalkableClinic>
              </Suspense>
            </div>}</>}
        </> : <div className="empty">Choose a case to begin.</div>}
      </main>
    </div>
    <NoticeToast message={toast} onClose={closeToast}/>
  </div>;
}
createRoot(document.getElementById('root')!).render(<App/>);


function TestReview({encounter,brief,onSource}:{encounter: Encounter; brief: Brief; onSource:(id:string)=>void}) {
  const results=encounter.events.filter(e=>e.type==='test_resulted');
  const targets=encounter.evaluation?.criteria.filter(c=>c.domain==='Investigation') ?? [];
  const relevant=new Set(targets.flatMap(c=>c.evidenceReferences.map(r=>r.eventId)));
  const first=results[0];
  const firstUseful=results.findIndex(e=>relevant.has(e.id));
  const missed=targets.filter(c=>c.verdict==='missed');
  const name=(e:Event)=>brief.actions.find(a=>a.id===e.payload.itemId)?.label;
  return <>
    {first ? <p>You started with <strong>{name(first)}</strong>. {firstUseful===0
      ? 'That gave you one of the key findings for this case.'
      : firstUseful>0 ? <>Your first key finding came from test {firstUseful+1}, <strong>{name(results[firstUseful])}</strong>. What question did the earlier testing answer?</>
      : 'The tests you requested did not include the key investigation for this case.'}</p>
      : <p>You submitted without a test result.</p>}
    {missed.length>0 && <p>On your next attempt, try the following investigation{missed.length>1?'s':''}. {missed.map(c=>c.label).join(' · ')}</p>}
    {first && <button className="quiet" onClick={()=>onSource(first.id)}>Replay the first result</button>}
    <p>{encounter.mode==='independent' ? 'Your first investigation counts toward focus.' : encounter.mode==='challenge' ? 'Full focus credit requires only the key tests.' : 'Choose tests that distinguish the alternatives.'}</p>
  </>;
}
