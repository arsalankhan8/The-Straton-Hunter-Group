import { useCallback, useEffect, useRef, useState } from 'react';
import { Portrait } from './Portrait';

const pad = (n) => String(n).padStart(2, '0');
const CLOSE_MS = 520;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Scroll lock that keeps the page exactly where it was (no jump, no layout shift). */
function lockScroll() {
  const root = document.documentElement;
  const gap = window.innerWidth - root.clientWidth;
  root.style.setProperty('--tm-scrollbar', `${gap}px`);
  root.classList.add('tm-scroll-locked');
}
function unlockScroll() {
  const root = document.documentElement;
  root.classList.remove('tm-scroll-locked');
  root.style.removeProperty('--tm-scrollbar');
}

/**
 * One reusable biography dialog for every team member.
 * - Native <dialog> + showModal(): focus is trapped and the page behind is inert.
 * - Escape, the close button, and backdrop clicks all run the same animated close.
 * - Focus returns to the Read profile control of the member last shown.
 */
export function BiographyModal({ members, index, onNavigate, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
  const timer = useRef(0);
  const phaseRef = useRef('closed');
  const wantsFocus = useRef(false);
  const [phase, setPhaseState] = useState('closed');
  const [shown, setShown] = useState(null);
  const setPhase = (p) => {
    phaseRef.current = p;
    setPhaseState(p);
  };

  // Open, or switch profile while open.
  useEffect(() => {
    const d = dialogRef.current;
    if (index == null || !d) return;
    setShown(index);
    // Each profile starts at the top (panel scrolls on mobile, the text column on desktop).
    const panel = scrollRef.current;
    if (panel) {
      panel.scrollTop = 0;
      const main = panel.querySelector('.tm-modal-main');
      if (main) main.scrollTop = 0;
    }
    if (!d.open) {
      clearTimeout(timer.current);
      lockScroll();
      d.showModal();
      wantsFocus.current = true;
      setPhase('opening');
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('open')));
    }
  }, [index]);

  // Runs after the panel has rendered, so Close exists to receive focus.
  useEffect(() => {
    if (wantsFocus.current && closeRef.current) {
      wantsFocus.current = false;
      closeRef.current.focus({ preventScroll: true });
    }
  }, [phase, shown]);

  const finish = useCallback(() => {
    clearTimeout(timer.current);
    const d = dialogRef.current;
    if (d?.open) d.close();
    unlockScroll();
    setPhase('closed');
    const id = shown != null ? members[shown]?.id : null;
    onClose();
    if (id) document.getElementById(`tm-read-${id}`)?.focus({ preventScroll: true });
  }, [members, onClose, shown]);

  const requestClose = useCallback(() => {
    if (phaseRef.current === 'closing' || phaseRef.current === 'closed') return;
    setPhase('closing');
    if (reducedMotion()) finish();
    else timer.current = window.setTimeout(finish, CLOSE_MS);
  }, [finish]);

  // Safety: never leave the page locked if the component unmounts mid-dialog.
  useEffect(() => () => {
    clearTimeout(timer.current);
    unlockScroll();
  }, []);

  const go = (step) => onNavigate((shown + step + members.length) % members.length);

  const m = shown != null ? members[shown] : null;
  const prev = m ? members[(shown - 1 + members.length) % members.length] : null;
  const next = m ? members[(shown + 1) % members.length] : null;

  return (
    <dialog
      ref={dialogRef}
      className={'tm-modal is-' + phase}
      aria-labelledby="tm-modal-name"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClose={() => {
        // Closed by the browser (e.g. a forced Escape): still clean up.
        if (phaseRef.current !== 'closed') finish();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'Tab') {
          // Keep keyboard focus cycling inside the dialog (native modals can tab out to browser UI).
          const items = [...e.currentTarget.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled);
          if (!items.length) return;
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && (document.activeElement === first || document.activeElement === e.currentTarget)) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }}
    >
      {m && (
        <div className="tm-modal-panel" ref={scrollRef}>
          <div className="tm-modal-bar">
            <span className="tm-modal-bar-label">Leadership profile</span>
            <button ref={closeRef} type="button" className="tm-modal-close" onClick={requestClose}>
              <span>Close</span>
              <span className="tm-modal-close-icon" aria-hidden="true" />
            </button>
          </div>

          <aside key={'a' + m.id} className="tm-modal-aside tm-swap">
            <div className="tm-modal-aside-grid" aria-hidden="true" />
            <p className="tm-modal-count" aria-hidden="true">
              <span>{pad(shown + 1)}</span> / {pad(members.length)}
            </p>
            <p className="tm-modal-ghost" aria-hidden="true">
              {m.name.split(' ').slice(-1)[0]}
            </p>
            <div className="tm-modal-portrait">
              <Portrait member={m} className="is-xl" loading="eager" />
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49" pathLength="1" />
              </svg>
            </div>
          </aside>

          <div className="tm-modal-main">
            <article key={'b' + m.id} className="tm-modal-article tm-swap">
              <p className="tm-modal-kicker">Leadership profile · {pad(shown + 1)}</p>
              <h2 id="tm-modal-name" className="tm-modal-name">
                <span className="tm-mask">
                  <span>{m.name}</span>
                </span>
              </h2>
              <p className="tm-modal-title">{m.title}</p>

              {m.quote && (
                <blockquote className="tm-modal-quote">
                  <p>“{m.quote}”</p>
                  <footer>— {m.name}</footer>
                </blockquote>
              )}

              <div className="tm-modal-bio">
                {m.fullBio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>

            <nav className="tm-modal-nav" aria-label="Other leadership profiles">
              <button type="button" onClick={() => go(-1)} className="tm-modal-step is-prev">
                <span className="tm-modal-step-label">Previous profile</span>
                <span className="tm-modal-step-name">{prev.name}</span>
              </button>
              <button type="button" onClick={() => go(1)} className="tm-modal-step is-next">
                <span className="tm-modal-step-label">Next profile</span>
                <span className="tm-modal-step-name">{next.name}</span>
              </button>
            </nav>
          </div>
        </div>
      )}
    </dialog>
  );
}
