import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';

export function CasePortrait() {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const frame = event.currentTarget;
    const {left, top, width, height} = frame.getBoundingClientRect();
    frame.style.setProperty('--tilt-x', ((.5 - (event.clientY - top) / height) * 12) + 'deg');
    frame.style.setProperty('--tilt-y', (((event.clientX - left) / width - .5) * 14) + 'deg');
  }
  return <div className="case-launch-art motion-portrait" aria-hidden="true" onPointerMove={tilt} onPointerLeave={event => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }}><div className="motion-portrait-image"/><div className="motion-portrait-light"/></div>;
}

export function CaseLoader({ encounter = false }: { encounter?: boolean }) {
  return <div className={`motion-skeleton${encounter ? ' motion-skeleton-clinic' : ''}`} role="status">
    <span className="sr-only">{encounter ? 'Loading the walkable clinic…' : 'Opening your learning workspace…'}</span>
    <div className="motion-skeleton-copy" aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="motion-skeleton-picture" aria-hidden="true"/>
  </div>;
}

export function StateLabel({ text, waiting = false }: { text: string; waiting?: boolean }) {
  return <span key={text} className={`motion-state${waiting ? ' motion-shimmer-text' : ''}`}>{text}</span>;
}

export function ParticipantAvatars({ patient }: { patient: string }) {
  return <div className="motion-avatars" aria-label="Conversation participants" role="group">
    <span className="motion-avatar motion-avatar-patient" aria-label={patient} role="img" title={patient}/>
    <span className="motion-avatar" aria-label="You, the learner" role="img" title="You, the learner">You</span>
  </div>;
}

export function SuccessCheck() {
  return <span className="motion-success-check" aria-hidden="true"/>;
}

export function CompletionBurst({ onDone }: { onDone: () => void }) {
  return <span className="motion-confetti" aria-hidden="true" onAnimationEnd={onDone}>
    {Array.from({length: 12}, (_, i) => <i key={i} style={{
      '--burst-angle': `${i * 30}deg`,
      '--burst-distance': `${24 + ((i * 11) % 22)}px`,
      '--burst-spin': `${35 + ((i * 27) % 135)}deg`,
    } as CSSProperties}/>)}
  </span>;
}

export function NoticeToast({ message, onClose }: { message: string | null; onClose: () => void }) {
  const timer = useRef<number | undefined>(undefined);
  const close = useRef<HTMLButtonElement>(null);
  const [view, setView] = useToastMessage(message);
  useEffect(() => {
    if (!message) return;
    timer.current = window.setTimeout(() => {
      if (document.activeElement !== close.current) onClose();
    }, 4500);
    return () => window.clearTimeout(timer.current);
  }, [message, onClose]);
  return <div className="motion-toast-host">
    <p className="sr-only" role="status">{message}</p>
    {view && <div className="motion-toast" data-closing={!message} onAnimationEnd={event => {
      if (event.target === event.currentTarget && !message) setView(null);
    }}>
      <SuccessCheck/><p>{view}</p>
      {message && <button ref={close} type="button" aria-label="Dismiss notification" onClick={onClose}>×</button>}
    </div>}
  </div>;
}


function useToastMessage(message: string | null) {
  const [view, setView] = useState(message);
  const [previousMessage, setPreviousMessage] = useState(message);
  if (message !== previousMessage) {
    setPreviousMessage(message);
    if (message) setView(message);
  }
  return [view, setView] as const;
}
