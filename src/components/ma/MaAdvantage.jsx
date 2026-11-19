import { useCallback, useId, useRef, useState } from 'react';
import { maAdvantage } from '../../data/ma';
import { Container } from '../ui';
import { span, useInView, usePinned, useScrollProgress } from './useMaMotion';

/* ---------- Conceptual model geometry (viewBox 640 × 640) ---------- */
const C = 320;
const NODES = [
  [320, 150], // operational
  [490, 320], // commercial
  [320, 490], // financial
  [150, 320], // due diligence
];
// Deterministic pseudo-random scatter so server/client and every visit match.
const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};
const SIGNALS = NODES.flatMap(([nx, ny], d) =>
  Array.from({ length: 8 }, (_, k) => {
    const s = d * 8 + k;
    const angle = (k / 8) * Math.PI * 2 + d * 0.4;
    const r = 30 + (k % 2) * 16;
    const x = nx + Math.cos(angle) * r;
    const y = ny + Math.sin(angle) * r;
    const sx = 40 + rand(s + 1) * 560;
    const sy = 40 + rand(s + 101) * 560;
    return { x, y, dx: sx - x, dy: sy - y, gap: k === 2 || k === 5 ? d % 2 === 0 || k === 2 : false, w: 6 + rand(s + 7) * 14 };
  }),
);
const LABEL_POS = [
  { left: '50%', top: '14.5%', align: 'center', dy: '-100%' },
  { left: '85%', top: '41%', align: 'center', dy: '-100%' },
  { left: '50%', top: '83%', align: 'center' },
  { left: '15%', top: '41%', align: 'center', dy: '-100%' },
];

/** Phase index → CSS variables used by the drawing. */
const phaseVars = (i) => ({ '--a': i >= 1 ? 1 : 0, '--b': i >= 2 ? 1 : 0, '--c': i >= 2 ? 1 : 0, '--d': i >= 3 ? 1 : 0 });

function ReadinessModel({ style, className = '' }) {
  return (
    <div className={'ma-model ' + className} style={style}>
      <svg viewBox="0 0 640 640" aria-hidden="true">
        {/* Architectural frame resolves last */}
        <rect x="70" y="70" width="500" height="500" className="ma-model-frame" pathLength="1" />
        <path d="M70 70 570 570M570 70 70 570" className="ma-model-diagonal" pathLength="1" />

        {/* Connections between dimensions and to the core */}
        <path d={`M${NODES.map((n) => n.join(' ')).join(' L')} Z`} className="ma-model-edge" pathLength="1" />
        {NODES.map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} L${C} ${C}`} className="ma-model-spoke" pathLength="1" />
        ))}

        {/* Signals: scattered → organized */}
        {SIGNALS.map((s, i) => (
          <g key={i} className="ma-signal" style={{ '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, '--w': s.w, '--k': i % 8 }}>
            <rect x={s.x - s.w / 2} y={s.y - 1.5} width={s.w} height="3" className="ma-signal-dash" />
            <circle cx={s.x} cy={s.y} r="3.2" className="ma-signal-dot" />
            {s.gap && (
              <>
                <circle cx={s.x} cy={s.y} r="9" className="ma-signal-gap" />
                <circle cx={s.x} cy={s.y} r="9" className="ma-signal-resolved" />
              </>
            )}
          </g>
        ))}

        {NODES.map(([x, y], i) => (
          <g key={i} className="ma-model-node">
            <circle cx={x} cy={y} r="22" className="ma-model-halo" />
            <circle cx={x} cy={y} r="7" />
          </g>
        ))}

        <circle cx={C} cy={C} r="58" className="ma-model-core-ring" pathLength="1" />
        <circle cx={C} cy={C} r="44" className="ma-model-core" />
      </svg>

      {maAdvantage.dimensions.map((label, i) => (
        <span
          key={label}
          className="ma-model-label"
          style={{ left: LABEL_POS[i].left, top: LABEL_POS[i].top, '--dy': LABEL_POS[i].dy || '0%' }}
        >
          {label}
        </span>
      ))}
      <span className="ma-model-core-label">{maAdvantage.core}</span>
    </div>
  );
}

export function MaAdvantage() {
  const pinned = usePinned();
  const id = useId();
  const [phase, setPhase] = useState(pinned ? 0 : 3);
  const [phaseTouched, setPhaseTouched] = useState(false);
  const last = useRef(-1);
  const [introRef, introIn] = useInView();

  const onProgress = useCallback((p, el) => {
    el.style.setProperty('--a', span(p, 0.08, 0.28).toFixed(3));
    el.style.setProperty('--b', span(p, 0.33, 0.47).toFixed(3));
    el.style.setProperty('--c', span(p, 0.5, 0.62).toFixed(3));
    el.style.setProperty('--d', span(p, 0.74, 0.9).toFixed(3));
    const i = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
    if (i !== last.current) {
      last.current = i;
      setPhase(i);
    }
  }, []);
  const pinRef = useScrollProgress({ mode: 'pin', enabled: pinned, onProgress });

  // Not pinned: the resolved model is shown by default; taps step through it.
  const shownPhase = pinned ? phase : phaseTouched ? phase : 3;
  const selectPhase = (i) => {
    setPhaseTouched(true);
    setPhase(i);
  };

  return (
    <section id="ma-advantage" className="ma-advantage" aria-labelledby="ma-advantage-title">
      <Container>
        <div ref={introRef} className={'ma-chapter-head ma-reveal' + (introIn ? ' is-in' : '')}>
          <span className="ma-chapter-num" aria-hidden="true">
            02
          </span>
          <div>
            <p className="ma-kicker">From uncertainty to transaction readiness</p>
            <h2 id="ma-advantage-title" className="ma-h2">
              {maAdvantage.title}
            </h2>
          </div>
        </div>
        <div className={'ma-advantage-intro ma-reveal' + (introIn ? ' is-in' : '')}>
          <p className="ma-statement">{maAdvantage.intro}</p>
          <p>{maAdvantage.body}</p>
        </div>
      </Container>

      <div ref={pinRef} className={pinned ? 'ma-advantage-pin' : 'ma-advantage-flow'}>
        <div className="ma-advantage-stage">
          <Container className="ma-advantage-grid">
            <div className="ma-advantage-side">
              <ol className="ma-phases" aria-label="How the readiness model resolves">
                {maAdvantage.phases.map((p, i) => {
                  const active = shownPhase === i;
                  const Tag = pinned ? 'div' : 'button';
                  return (
                    <li key={p.title} className={'ma-phase' + (active ? ' is-active' : '') + (shownPhase > i ? ' is-past' : '')}>
                      <Tag
                        {...(!pinned && { type: 'button', 'aria-pressed': active, 'aria-controls': id + '-model', onClick: () => selectPhase(i) })}
                        className="ma-phase-head"
                      >
                        <span className="ma-phase-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="ma-phase-title">{p.title}</span>
                      </Tag>
                      <p className="ma-phase-text">{p.text}</p>
                    </li>
                  );
                })}
              </ol>
              <p className="ma-advantage-closing">{maAdvantage.closing}</p>
            </div>

            <div id={id + '-model'} className="ma-advantage-visual">
              <ReadinessModel style={pinned ? undefined : phaseVars(shownPhase)} className={pinned ? '' : 'is-stepped'} />
              <p className="ma-note">Conceptual model · Illustrates how readiness is evaluated · No assessment results shown</p>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
