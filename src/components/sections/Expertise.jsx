import { useEffect, useRef, useState } from 'react';
import { useDivision } from '../../context/DivisionContext';
import { divisions } from '../../data/content';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { ArrowLink, Container } from '../ui';
import '../../styles/expertise.css';

/* ==========================================================================
   Expertise — an animated division showcase.
   A navy stage plays a scene for the active division; the list beside it
   advances on its own (pausing on hover, focus, or when off screen) and any
   division can be chosen directly.
   ========================================================================== */

const CYCLE_MS = 6500;

/** Franchise Growth: a system scaling outward from its head office. */
function FranchiseScene() {
  const rings = [
    { r: 52, n: 6 },
    { r: 92, n: 10 },
    { r: 132, n: 14 },
  ];
  return (
    <g className="dx-scene-franchise">
      {rings.map((ring, k) => (
        <ellipse key={ring.r} cx="250" cy="200" rx={ring.r * 1.4} ry={ring.r * 0.95} className="dx-orbit" pathLength="1" style={{ '--d': `${k * 0.15}s` }} />
      ))}
      {rings.flatMap((ring, k) =>
        Array.from({ length: ring.n }, (_, i) => {
          const a = ((i + k * 0.35) / ring.n) * Math.PI * 2;
          const x = 250 + Math.cos(a) * ring.r * 1.4;
          const y = 200 + Math.sin(a) * ring.r * 0.95;
          const lit = (i + k) % 4 === 0;
          const d = `${0.35 + k * 0.25 + i * 0.03}s`;
          return (
            <g key={`${k}-${i}`}>
              <line x1="250" y1="200" x2={x} y2={y} className={'dx-link' + (lit ? ' is-lit' : '')} pathLength="1" style={{ '--d': d }} />
              <circle cx={x} cy={y} r={5 - k} className={'dx-node' + (lit ? ' is-lit' : '')} style={{ '--d': d }} />
            </g>
          );
        }),
      )}
      <circle cx="250" cy="200" r="30" className="dx-pulse" />
      <circle cx="250" cy="200" r="16" className="dx-core" />
    </g>
  );
}

/** Manufacturing: production lanes in motion, margin rising across them. */
function ManufacturingScene() {
  const lanes = [120, 200, 280];
  return (
    <g className="dx-scene-manufacturing">
      {[130, 250, 370].map((x, i) => (
        <line key={x} x1={x} y1="70" x2={x} y2="330" className="dx-stage" style={{ '--d': `${i * 0.1}s` }} />
      ))}
      {lanes.map((y, l) => (
        <g key={y}>
          <line x1="40" y1={y} x2="460" y2={y} className="dx-lane" pathLength="1" style={{ '--d': `${l * 0.12}s` }} />
          <g className="dx-belt" style={{ '--speed': `${7 + l * 2}s` }}>
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={-60 + i * 80} y={y - 11} width={40 - l * 4} height="22" rx="3" className={'dx-batch' + ((i + l) % 3 === 0 ? ' is-lit' : '')} />
            ))}
          </g>
        </g>
      ))}
      <polyline points="40,345 130,330 210,316 290,262 370,218 460,150" className="dx-margin" pathLength="1" />
      <circle cx="460" cy="150" r="7" className="dx-margin-end" />
    </g>
  );
}

/** M&A: two businesses converge into one combined structure. */
function MaScene() {
  return (
    <g className="dx-scene-ma">
      <circle cx="190" cy="200" r="100" className="dx-entity is-left" />
      <circle cx="310" cy="200" r="100" className="dx-entity is-right" />
      <path d="M250 120A100 100 0 0 1 250 280A100 100 0 0 1 250 120Z" className="dx-overlap" />
      {[-1, 1].flatMap((s) =>
        [0, 1, 2, 3].map((i) => (
          <line key={`${s}${i}`} x1={250 + s * (230 - i * 12)} y1={90 + i * 74} x2="250" y2="200" className="dx-flow" pathLength="1" style={{ '--d': `${0.7 + i * 0.1}s` }} />
        )),
      )}
      <circle cx="250" cy="200" r="30" className="dx-pulse" />
      <circle cx="250" cy="200" r="12" className="dx-core" />
    </g>
  );
}

const SCENES = { franchise: FranchiseScene, manufacturing: ManufacturingScene, ma: MaScene };

export function Expertise() {
  const { active, setActive } = useDivision();
  const index = Math.max(0, divisions.findIndex((d) => d.key === active));
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar after a manual choice

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && !held && !reduced;
  const choose = (i) => {
    setActive(divisions[i].key);
    setCycle((c) => c + 1);
  };
  const next = () => setActive(divisions[(index + 1) % divisions.length].key);
  const d = divisions[index];

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className={'dx' + (playing ? ' is-playing' : '')}
      aria-labelledby="expertise-title"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <Container>
        <div className="chapter-intro">
          <h2 id="expertise-title">
            Different businesses.
            <br />
            One transformation mindset.
          </h2>
          <p>Three specialist divisions. Executive-led expertise for the moments that define what your business becomes.</p>
        </div>

        <div className="dx-layout">
          {/* Stage: one animated scene per division */}
          <div className="dx-stage-panel" aria-hidden="true">
            <svg viewBox="0 0 500 400" className="dx-svg">
              <g className="dx-grid">
                {[100, 200, 300, 400].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="400" />
                ))}
                {[100, 200, 300].map((y) => (
                  <line key={y} x1="0" y1={y} x2="500" y2={y} />
                ))}
              </g>
              {divisions.map((div, i) => {
                const Scene = SCENES[div.key];
                return (
                  <g key={div.key} className={'dx-scene' + (i === index ? ' is-active' : '')}>
                    <Scene />
                  </g>
                );
              })}
            </svg>
            <div className="dx-stage-caption">
              <span key={d.key} className="dx-stage-num">
                {d.num}
              </span>
              <span className="dx-stage-label">{['Built to scale', 'Built to perform', 'Built for what’s next'][index]}</span>
            </div>
          </div>

          {/* The divisions */}
          <ol className="dx-list">
            {divisions.map((div, i) => {
              const on = i === index;
              return (
                <li key={div.key} className={'dx-item' + (on ? ' is-active' : '')}>
                  <button type="button" className="dx-trigger" aria-expanded={on} aria-controls={`dx-panel-${div.key}`} onClick={() => choose(i)}>
                    <span className="dx-item-num">{div.num}</span>
                    <span className="dx-item-title">{div.title}</span>
                    <span className="dx-item-icon" aria-hidden="true" />
                  </button>
                  <span className="dx-progress" aria-hidden="true">
                    {on && <span key={`${div.key}-${cycle}`} className="dx-progress-fill" style={{ '--cycle': `${CYCLE_MS}ms` }} onAnimationEnd={next} />}
                  </span>
                  <div id={`dx-panel-${div.key}`} className="dx-panel" inert={!on}>
                    <div className="dx-panel-inner">
                      <p className="dx-lead">{div.lead}</p>
                      <p className="dx-summary">{div.summary}</p>
                      <p className="dx-text">{div.body}</p>
                      <ul className="dx-tags" aria-label={`${div.title} capabilities`}>
                        {div.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <ArrowLink href={div.cta.href}>{div.cta.label}</ArrowLink>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
