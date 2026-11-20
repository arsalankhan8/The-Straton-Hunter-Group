import { useEffect, useId, useRef, useState } from 'react';
import { diagnosticSteps } from '../../data/content';
import { Container, Button } from '../ui';

const stages = [
  { name: 'Business inputs', caption: 'Start with the evidence.', body: 'Operating data, financial information, leadership perspectives, and the realities of your system provide the starting point.', items: ['Operations', 'Financials', 'Brand & customers', 'Leadership'] },
  { name: 'Analysis', caption: 'Connect the signals.', body: diagnosticSteps[0].body, items: ['Patterns', 'Gaps', 'Relationships', 'Benchmarks'] },
  { name: 'Readiness insights', caption: 'See where you stand.', body: diagnosticSteps[1].body, items: ['Operating performance', 'Brand & demand', 'Expansion capability', 'Enterprise readiness'] },
  { name: 'Strategic action', caption: 'Prioritize. Align. Execute.', body: diagnosticSteps[3].body, items: ['Priorities', 'Communication Playbook', 'Leadership alignment', 'Implementation'] },
];

/** Time each stage stays active while autoplaying (ms). Keep in sync with --workflow-step in CSS. */
const STEP_MS = 6500;
const PATHS = ['M0 25 C100 25 80 130 200 130', 'M0 95 C100 95 80 130 200 130', 'M0 165 C100 165 80 130 200 130', 'M0 235 C100 235 80 130 200 130'];

/**
 * Diagnostic workflow. Autoplays through the four stages while on screen (progress bar on the active tab);
 * hover/focus pauses, clicking a stage jumps to it. Each stage change re-mounts the graphic + copy so their
 * entrance animations replay. No autoplay or looping motion under prefers-reduced-motion.
 */
export function Performant() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef(null);
  const id = useId();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % stages.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, active]);

  const stage = stages[active];

  return (
    <section
      ref={rootRef}
      className={`ai-chapter${inView ? ' is-in' : ''}${playing ? ' is-playing' : ''}`}
      aria-labelledby={id + '-title'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      <Container>
        <div className="chapter-intro">
          <h2 id={id + '-title'}>Intelligence is the start.<br />Action is the difference.</h2>
          <p>PerformANT AI connects business diagnostics with the experience of executives who know how to act on them.</p>
        </div>

        <div className="workflow-controls" aria-label="Explore the diagnostic workflow">
          {stages.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === active} aria-controls={id + '-panel'} onClick={() => setActive(i)} style={{ '--i': i }}>
              <span>0{i + 1}</span>
              {s.name}
              <span aria-hidden="true">→</span>
              {/* key restarts the fill each time this tab becomes active */}
              {i === active && <i key={active} className="workflow-progress" aria-hidden="true" />}
            </button>
          ))}
        </div>

        <div className="workflow-panel" id={id + '-panel'} aria-live={playing ? 'off' : 'polite'}>
          <div className="workflow-graphic" aria-hidden="true" key={'g' + active}>
            <div className="workflow-inputs">
              {stage.items.map((s, i) => (
                <span key={s} style={{ '--item': i }}>{s}</span>
              ))}
            </div>
            <svg viewBox="0 0 200 260" preserveAspectRatio="none">
              {PATHS.map((d, i) => (
                <g key={d} style={{ '--item': i }}>
                  <path className="workflow-line" d={d} pathLength="1" />
                  <path className="workflow-signal" d={d} pathLength="1" />
                </g>
              ))}
            </svg>
            <div className="workflow-core">
              <i className="workflow-orbit" />
              PerformANT<span>AI</span>
            </div>
          </div>

          <div className="workflow-copy" key={'c' + active}>
            <p className="workflow-label">PerformANT AI / {stage.name}</p>
            <h3>{stage.caption}</h3>
            <p>{stage.body}</p>
            <p>{diagnosticSteps[2].body}</p>
            <Button href="#contact" variant="dark" arrow>Discuss your business</Button>
          </div>
        </div>

        <p className="workflow-note">An explanation of our diagnostic process. This is not a live AI assessment.</p>
      </Container>
    </section>
  );
}
