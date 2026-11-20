import { Fragment } from 'react';
import { ma, maHero } from '../../data/ma';
import { Button, Container } from '../ui';
import { useInView, useScrollProgress } from './useMaMotion';

/** 01 · An architectural frame opens onto the boardroom. */
export function MaHero() {
  const ref = useScrollProgress({ mode: 'exit' });
  return (
    <section ref={ref} id="top" className="ma-hero surface-dark" aria-labelledby="ma-title">
      <div className="ma-hero-columns" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <figure className="ma-hero-media">
        <img src={maHero.image} alt={maHero.imageAlt} width="2560" height="1707" fetchPriority="high" />
        <span className="ma-hero-media-shade" aria-hidden="true" />
        <svg className="ma-hero-marks" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 40V14H40M360 14H386V40M386 560V586H360M40 586H14V560" />
        </svg>
        <figcaption>
          <span>Preparation</span>
          <span aria-hidden="true" className="ma-hero-caption-rule" />
          <span>Closing</span>
        </figcaption>
      </figure>

      <span className="ma-hero-rule" aria-hidden="true" />

      <Container className="ma-hero-shell">
        <p className="ma-hero-eyebrow">
          <span>{maHero.eyebrow}</span>
        </p>

        <h1 id="ma-title" className="ma-hero-title">
          {maHero.title.map((line, i) => (
            <span key={line} className="ma-mask-line" style={{ '--i': i }}>
              <span className={i === maHero.title.length - 1 ? 'hero-title-accent' : undefined}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="ma-hero-support">
          <p className="ma-hero-mantra">{maHero.mantra}</p>
          <p className="ma-hero-copy">{maHero.description}</p>
          <div className="ma-hero-action">
            <Button href={ma.booking} variant="lime" size="lg" arrow>
              {maHero.cta}
            </Button>
          </div>
        </div>
      </Container>

      {/* Leads the eye into the next chapter */}
      <span className="ma-hero-lead" aria-hidden="true" />
    </section>
  );
}

const RIBBON_ICONS = {
  seal: (
    <>
      <path d="M12 2.5l2.2 1.6 2.7-.2.9 2.6 2.3 1.4-.8 2.6.8 2.6-2.3 1.4-.9 2.6-2.7-.2L12 21.5l-2.2-1.6-2.7.2-.9-2.6-2.3-1.4.8-2.6-.8-2.6 2.3-1.4.9-2.6 2.7.2z" />
      <path d="M8.6 12.2l2.3 2.2 4.5-4.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
  arrow: <path d="M3.5 12h17M14 5.5l6.5 6.5-6.5 6.5" />,
  // Pen signing a line: the deal is closed.
  sign: <path d="M4.5 16.5L15 6a2.1 2.1 0 013 3L7.5 19.5h-3zM13.2 7.8l3 3M12.5 20.5h7" />,
};

function RibbonIcon({ name }) {
  return (
    <svg className="ma-ribbon-icon" viewBox="0 0 24 24" aria-hidden="true">
      {RIBBON_ICONS[name]}
    </svg>
  );
}

/**
 * One ribbon's content. Each set repeats the items `repeat` times so a single set is always wider
 * than the ribbon (no blank tail); the set is rendered twice so the track loops by sliding exactly half.
 */
function RibbonTrack({ repeat = 1, children }) {
  const set = Array.from({ length: repeat }, (_, i) => <Fragment key={i}>{children}</Fragment>);
  return (
    <div className="ma-ribbon-track">
      <div className="ma-ribbon-set">{set}</div>
      <div className="ma-ribbon-set">{set}</div>
    </div>
  );
}

/**
 * The hero's supporting statement as two crossing, tilted marquee ribbons
 * (navy back band scrolling left, lime front band scrolling right). The full
 * sentence stays in the DOM for screen readers and search; ribbons are decorative.
 */
export function MaBridge() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <div ref={ref} className={'ma-bridge' + (inView ? ' is-in' : '')}>
      <div className="ma-ribbons" aria-hidden="true">
        <div className="ma-ribbon is-back">
          <RibbonTrack repeat={2}>
            {maHero.ribbons.primary.map((word) => (
              <span key={word} className="ma-ribbon-item">
                {word}
                <i className="ma-ribbon-slash" />
              </span>
            ))}
          </RibbonTrack>
        </div>
        <div className="ma-ribbon is-front">
          <RibbonTrack repeat={3}>
            {maHero.ribbons.secondary.map((item) => (
              <span key={item.label} className="ma-ribbon-item">
                {item.label}
                {item.to && (
                  <>
                    <RibbonIcon name="arrow" />
                    {item.to}
                  </>
                )}
                <RibbonIcon name={item.icon} />
              </span>
            ))}
          </RibbonTrack>
        </div>
      </div>

      {/* The full statement the ribbons summarise, so the keywords have context. */}
      <Container>
        <div className="ma-bridge-copy">
          <p className="ma-kicker">{maHero.ribbons.kicker}</p>
          <p className="ma-bridge-statement">{maHero.secondary}</p>
        </div>
      </Container>
    </div>
  );
}
