import { useCallback, useRef, useState } from 'react';
import { maProcess } from '../../data/ma';
import { Container } from '../ui';
import { SCENES } from './ProcessScenes';
import { scrollToProgress, span, useInView, usePinned, useScrollProgress } from './useMaMotion';

const pad = (n) => String(n).padStart(2, '0');
const STAGES = maProcess.stages;

/** Desktop: one pinned composition, stage driven by scroll (and clickable). */
function PinnedProcess() {
  const [active, setActive] = useState(0);
  const last = useRef(0);
  const onProgress = useCallback((p, el) => {
    STAGES.forEach((_, i) => {
      // Each stage builds over the first ~70% of its quarter, then holds.
      el.style.setProperty(`--s${i}`, span(p, i / 4 + (i === 0 ? -0.02 : 0.01), i / 4 + 0.18).toFixed(3));
    });
    const i = Math.min(3, Math.floor(p * 4));
    if (i !== last.current) {
      last.current = i;
      setActive(i);
    }
  }, []);
  const ref = useScrollProgress({ mode: 'pin', onProgress });
  const go = (i) => scrollToProgress(ref.current, i === 3 ? 0.97 : (i + 0.6) / 4);

  return (
    <div ref={ref} className="ma-process-pin" data-stage={active}>
      <div className="ma-process-stage">
        <Container className="ma-process-grid">
          <div className="ma-process-text" aria-live="polite">
            {STAGES.map((s, i) => (
              <article key={s.key} className={'ma-stage-copy' + (i === active ? ' is-active' : i < active ? ' is-past' : '')} aria-hidden={i !== active}>
                <span className="ma-stage-num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h3 className="ma-stage-name">
                  <span className="sr-only">Stage {pad(i + 1)}: </span>
                  {s.name}
                </h3>
                <p className="ma-stage-lead">{s.lead}</p>
                <ul className="ma-stage-items">
                  {s.items.map((item, k) => (
                    <li key={item} style={{ '--k': k }}>
                      <span aria-hidden="true">{pad(i + 1)}.{k + 1}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <figure className="ma-process-visual">
            <svg viewBox="0 0 600 600" aria-hidden="true">
              <g className="ma-process-grid-lines">
                {[100, 200, 300, 400, 500].map((v) => (
                  <path key={v} d={`M${v} 20V580M20 ${v}H580`} />
                ))}
              </g>
              {SCENES.map((Scene, i) => (
                <g key={i} className={'ma-scene' + (i === active ? ' is-active' : '')} style={{ '--s': `var(--s${i})` }}>
                  <Scene />
                </g>
              ))}
            </svg>
            <figcaption>
              {STAGES.map((s, i) => (
                <span key={s.key} className={i === active ? 'is-active' : ''} aria-hidden={i !== active}>
                  {s.caption}
                </span>
              ))}
            </figcaption>
          </figure>
        </Container>

        <Container>
          <nav className="ma-track" aria-label="Transaction stages">
            {STAGES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? 'step' : undefined}
                className={'ma-track-step' + (i === active ? ' is-active' : '') + (i < active ? ' is-past' : '')}
              >
                <span className="ma-track-fill" style={{ '--f': `var(--s${i})` }} aria-hidden="true" />
                <span className="ma-track-num">{pad(i + 1)}</span>
                <span className="ma-track-name">{s.name}</span>
              </button>
            ))}
          </nav>
        </Container>
      </div>
    </div>
  );
}

/** Mobile / reduced motion: a vertical narrative with the same stage visuals. */
function FlowStage({ stage, index }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const Scene = SCENES[index];
  return (
    <li ref={ref} className={'ma-flow-stage' + (inView ? ' is-in' : '')}>
      <div className="ma-flow-head">
        <span className="ma-stage-num" aria-hidden="true">
          {pad(index + 1)}
        </span>
        <h3 className="ma-stage-name">
          <span className="sr-only">Stage {pad(index + 1)}: </span>
          {stage.name}
        </h3>
      </div>
      <p className="ma-stage-lead">{stage.lead}</p>
      <figure className="ma-flow-visual">
        <svg viewBox="0 0 600 600" aria-hidden="true">
          <g className="ma-scene is-active">
            <Scene />
          </g>
        </svg>
        <figcaption>{stage.caption}</figcaption>
      </figure>
      <ul className="ma-stage-items">
        {stage.items.map((item, k) => (
          <li key={item}>
            <span aria-hidden="true">
              {pad(index + 1)}.{k + 1}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function MaProcess() {
  const pinned = usePinned();
  const [headRef, headIn] = useInView();
  return (
    <section id="ma-process" className="ma-process surface-dark" aria-labelledby="ma-process-title">
      <Container>
        <div ref={headRef} className={'ma-chapter-head ma-reveal' + (headIn ? ' is-in' : '')}>
          <span className="ma-chapter-num" aria-hidden="true">
            03
          </span>
          <div>
            <p className="ma-kicker">Prepare · Identify · Negotiate · Close</p>
            <h2 id="ma-process-title" className="ma-h2">
              {maProcess.title}
            </h2>
          </div>
        </div>
        <p className={'ma-process-intro ma-statement ma-reveal' + (headIn ? ' is-in' : '')}>{maProcess.intro}</p>
      </Container>

      {pinned ? (
        <PinnedProcess />
      ) : (
        <Container>
          <ol className="ma-flow">
            {STAGES.map((s, i) => (
              <FlowStage key={s.key} stage={s} index={i} />
            ))}
          </ol>
        </Container>
      )}
    </section>
  );
}
