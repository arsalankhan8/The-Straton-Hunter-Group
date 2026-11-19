import { useId, useState } from 'react';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';
import { maAudiences } from '../../data/ma';
import { Container } from '../ui';
import { useInView } from './useMaMotion';

const pad = (n) => String(n).padStart(2, '0');

/** Abstract capital-structure graphic for "Brands Seeking Investment or Capital". */
function CapitalGraphic() {
  return (
    <svg className="ma-capital-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="ma-capital-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${i * 50} 0V500`} />
        ))}
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={120 - i * 14} y={330 - i * 52} width={160 + i * 28} height="38" style={{ '--k': i }} />
      ))}
      <path className="ma-capital-line" d="M60 470 200 90 340 470" pathLength="1" />
      <circle cx="200" cy="90" r="8" />
    </svg>
  );
}

function AudienceMedia({ item, index, className = '' }) {
  return (
    <div className={'ma-aud-media ' + className}>
      {item.image ? <img src={item.image} alt={item.alt} loading="lazy" decoding="async" /> : <CapitalGraphic />}
      <span className="ma-aud-media-num" aria-hidden="true">
        {pad(index + 1)}
      </span>
      <span className="ma-aud-media-tag">{item.tag}</span>
    </div>
  );
}

export function MaAudiences() {
  const [active, setActive] = useState(0);
  const desktop = useMediaQuery(MQ.lg);
  const id = useId();
  const [headRef, headIn] = useInView();
  const { items } = maAudiences;

  return (
    <section id="ma-audiences" className="ma-audiences" aria-labelledby="ma-audiences-title">
      <Container>
        <div ref={headRef} className={'ma-audiences-head ma-reveal' + (headIn ? ' is-in' : '')}>
          <div className="ma-chapter-head">
            <span className="ma-chapter-num" aria-hidden="true">
              04
            </span>
            <h2 id="ma-audiences-title" className="ma-h2">
              {maAudiences.title}
            </h2>
          </div>
          <p className="ma-statement">{maAudiences.intro}</p>
        </div>

        <div className="ma-aud-layout">
          <ol className="ma-aud-index">
            {items.map((item, i) => {
              const selected = active === i;
              const panelId = `${id}-${i}`;
              return (
                <li key={item.title} className={'ma-aud-row' + (selected ? ' is-active' : '')}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={selected}
                      aria-controls={panelId}
                      onClick={() => setActive(i)}
                      onFocus={() => desktop && setActive(i)}
                      onPointerEnter={(e) => {
                        if (desktop && e.pointerType === 'mouse') setActive(i);
                      }}
                      className="ma-aud-trigger"
                    >
                      <span className="ma-aud-num">{pad(i + 1)}</span>
                      <span className="ma-aud-title">{item.title}</span>
                      <span className="ma-aud-cue" aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={panelId} className="ma-aud-panel" role="region" aria-label={item.title}>
                    <div className="ma-aud-panel-inner">
                      <p>{item.body}</p>
                      {!desktop && <AudienceMedia item={item} index={i} className="is-inline" />}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {desktop && (
            <div className="ma-aud-stage" aria-hidden="true">
              {items.map((item, i) => (
                <AudienceMedia key={item.title} item={item} index={i} className={i === active ? 'is-active' : ''} />
              ))}
              <span className="ma-aud-stage-frame" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
