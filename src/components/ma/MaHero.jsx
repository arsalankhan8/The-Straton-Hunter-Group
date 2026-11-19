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

/** The hero's supporting paragraph, given room of its own as the page's first statement. */
export function MaBridge() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div className="ma-bridge">
      <Container>
        <p ref={ref} className={'ma-bridge-text ma-reveal' + (inView ? ' is-in' : '')}>
          {maHero.secondary}
        </p>
      </Container>
    </div>
  );
}
