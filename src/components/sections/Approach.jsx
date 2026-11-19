import { useCallback, useEffect, useRef, useState } from 'react';
import { processSteps } from '../../data/content';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrollFrame } from '../../hooks/useScrollY';
import { Container } from '../ui';

const signals = Array.from({ length: 18 }, (_, i) => ({ x: 45 + ((i * 83) % 510), y: 45 + ((i * 67) % 310) }));
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const toStage = (p) => (p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2);

/** Pin only where the whole composition fits on screen and motion is welcome. */
const PIN_QUERY = '(min-width: 64rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)';

export function Approach() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);
  const lastStage = useRef(0);
  const [stage, setStage] = useState(0);
  const [manual, setManual] = useState(null);
  const lg = useMediaQuery(MQ.lg);
  const pinCapable = useMediaQuery(PIN_QUERY);
  const [fits, setFits] = useState(true);
  const pinned = pinCapable && fits;

  // Pinning needs the heading + diagram + stages to fit in one viewport.
  useEffect(() => {
    if (!pinCapable) return undefined;
    const check = () => {
      const el = contentRef.current;
      if (!el) return;
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--spacing-header')) * 16 || 84;
      setFits(el.offsetHeight + header + 32 <= window.innerHeight);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(contentRef.current);
    window.addEventListener('resize', check);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', check);
    };
  }, [pinCapable]);

  useScrollFrame(
    useCallback(() => {
      const section = sectionRef.current;
      if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const vh = window.innerHeight;
      let p;
      if (pinned) {
        // The diagram is held on screen; the three stages share the pinned scroll distance.
        const box = trackRef.current.getBoundingClientRect();
        p = clamp01(-box.top / Math.max(1, box.height - vh));
      } else if (!lg && visualRef.current) {
        // Phones: stages advance only while the diagram itself is fully visible.
        const v = visualRef.current.getBoundingClientRect();
        const header = 72;
        p = clamp01((vh - v.height - v.top) / Math.max(1, vh - v.height - header));
      } else {
        const box = section.getBoundingClientRect();
        p = clamp01((vh * 0.35 - box.top) / Math.max(1, box.height - vh * 0.5));
      }
      const next = toStage(p);
      if (next !== lastStage.current) {
        lastStage.current = next;
        setStage(next);
        setManual(null); // scrolling takes over again after a manual choice
      }
    }, [pinned, lg]),
  );

  const choose = (i) => {
    if (pinned) {
      // Jump the pinned scroll to the middle of that stage.
      const track = trackRef.current;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const travel = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + travel * ((i + 0.5) / 3), behavior: 'smooth' });
    } else {
      setManual(i === manual ? null : i);
    }
  };

  const active = manual ?? stage;

  return (
    <section ref={sectionRef} id="approach" className={'method-chapter surface-dark' + (pinned ? ' is-pinned' : '')} aria-labelledby="approach-title">
      <Container>
        <div className="method-heading">
            <h2 id="approach-title">
              Transformation is
              <br />a connected journey.
            </h2>
            <p>
              Listen. Learn. Act.
              <br />A disciplined process, from the first signal to the next strategic move.
            </p>
        </div>
      </Container>
      <div ref={trackRef} className="method-track">
        <div className="method-pin">
          <Container>
          <div ref={contentRef} className="method-composition">
            <div ref={visualRef} className="method-visual">
              <svg viewBox="0 0 600 400" aria-hidden="true">
                <path d="M40 340H560M40 240H560M40 140H560M100 40V360M200 40V360M300 40V360M400 40V360M500 40V360" className="method-grid" />
                {signals.map((p, i) => {
                  const x = active === 0 ? p.x : active === 1 ? 130 + (i % 3) * 170 : 65 + i * 27;
                  const y = active === 0 ? p.y : active === 1 ? 75 + Math.floor(i / 3) * 48 : 330 - i * 15;
                  const nx = active === 0 ? 300 : active === 1 ? 130 + (i % 3) * 170 : 65 + Math.min(17, i + 1) * 27;
                  const ny = active === 0 ? 200 : active === 1 ? 200 : 330 - Math.min(17, i + 1) * 15;
                  // Paths (not <line>) so the connection geometry can glide with CSS.
                  return (
                    <g key={i} style={{ '--i': i }}>
                      <path d={`M${x} ${y}L${nx} ${ny}`} className="method-link" />
                      <circle cx={x} cy={y} r={active === 2 ? 5 : 7} className="method-signal" />
                    </g>
                  );
                })}
                <text x="40" y="390" className="method-svg-label" key={active}>
                  {['Signals converge', 'Patterns become clear', 'Direction takes shape'][active]}
                </text>
              </svg>
              <p>Conceptual view of our methodology</p>
            </div>
            <div className="method-stages">
              {processSteps.map((step, i) => (
                <div key={step.title} className={active === i ? 'method-stage active' : 'method-stage'}>
                  <button aria-expanded={active === i} aria-controls={'method-' + i} onClick={() => choose(i)}>
                    <span>0{i + 1}</span>
                    <span className="method-name">{step.title}.</span>
                    <span aria-hidden="true">{active === i ? '−' : '+'}</span>
                  </button>
                  {/* Height animates (grid 0fr → 1fr) so one stage closes as the next opens. */}
                  <div id={'method-' + i} className="method-panel" inert={active !== i}>
                    <div className="method-panel-inner">
                      <h4>{step.summary}</h4>
                      <p>{step.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
