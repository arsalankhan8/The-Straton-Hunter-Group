import { useId } from 'react';
import { useFranchiseSequence } from './useFranchiseSequence';
import { fgHero } from '../../data/franchiseGrowth';
import { Button, Container, Icon, Link } from '../ui';
import '../../styles/franchise-hero.css';

const lenses = [
  {
    name: 'Operating performance',
    label: 'A stronger operating core.',
    detail: 'Connect Head Office capability with the systems and standards that shape everyday performance.',
    zone: 'operations',
  },
  {
    name: 'Expansion capability',
    label: 'Growth the system can support.',
    detail: 'See how your operating foundation connects to the people, processes, and infrastructure required to scale.',
    zone: 'expansion',
  },
  {
    name: 'Enterprise value',
    label: 'Clarity on what creates value.',
    detail: 'Bring performance and growth readiness into one view, so your next move starts with a clearer picture.',
    zone: 'value',
  },
];

const units = [
  { x: 125, y: 140, zone: 'operations' },
  { x: 245, y: 80, zone: 'operations' },
  { x: 365, y: 20, zone: 'expansion' },
  { x: 365, y: 260, zone: 'operations' },
  { x: 485, y: 200, zone: 'value' },
  { x: 605, y: 140, zone: 'expansion' },
];

function SystemCutaway({ active }) {
  const id = useId();
  return (
    <svg viewBox="0 0 850 430" className="fg-cutaway" role="img" aria-labelledby={id}>
      <title id={id}>Conceptual cutaway of a franchise system: head office, operating units, expansion capability, and enterprise value. No business scores are shown.</title>
      <defs>
        <pattern id={id + '-grid'} width="60" height="30" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 425 0)">
          <path d="M60 0H0V30" fill="none" stroke="#15203f" strokeOpacity=".09" />
        </pattern>
      </defs>
      <path d="M55 215L425 30L795 215L425 400Z" fill={'url(#' + id + '-grid)'} />
      <path d="M55 235L425 420L795 235" className="fg-cutaway-base" />
      <path d="M55 215L425 400L795 215M425 400V420" className="fg-cutaway-edge" />
      <g className="fg-system-routes" aria-hidden="true">
        <path d="M425 215L185 95M425 215L665 95M425 215L185 335M425 215L665 335" />
        <path d="M185 155L425 35L665 155M185 275L425 395L665 275" />
      </g>
      {units.map((unit, i) => (
        <g key={i} className={'fg-unit ' + (active === unit.zone ? 'is-selected' : '')} style={{ '--unit-order': i }}>
          <g transform={'translate(' + unit.x + ' ' + unit.y + ')'}>
            <path d="M0 50L80 90L160 50L80 10Z" className="fg-unit-shadow" />
            <path d="M0 28L80 68V88L0 48ZM80 68L160 28V48L80 88Z" className="fg-unit-side" />
            <path d="M0 28L80 -12L160 28L80 68Z" className="fg-unit-roof" />
            <path d="M27 28L80 2L133 28L80 54ZM80 2V54M53 15L106 41" className="fg-unit-plan" />
          </g>
        </g>
      ))}
      <g className="fg-head-office">
        <path d="M305 210L425 270L545 210V240L425 300L305 240Z" className="fg-office-side" />
        <path d="M305 210L425 150L545 210L425 270Z" className="fg-office-roof" />
        <text x="425" y="207" textAnchor="middle">Head office</text>
        <text x="425" y="226" textAnchor="middle" className="fg-office-subtitle">System intelligence</text>
      </g>
      <g className="fg-cutaway-annotations">
        <path d="M115 180H40V125M685 110H800V65M600 325H785V365" />
        <text x="40" y="113">Unit operations</text>
        <text x="800" y="53" textAnchor="end">Expansion readiness</text>
        <text x="785" y="386" textAnchor="end">Enterprise value</text>
      </g>
    </svg>
  );
}

export function FgHero() {
  const { sequenceRef, panelRef, active, pinned, selectStage } = useFranchiseSequence(lenses.length);
  const descriptionId = useId();

  return (
    <section id="top" className="fg-editorial-hero" aria-labelledby="fg-title">
      <div className="fg-header-ground" aria-hidden="true" />
      <div className="fg-hero-cinema surface-dark">
        <img className="fg-cinema-image" src={fgHero.image} alt="" fetchPriority="high" />
        <div className="fg-cinema-scrim" aria-hidden="true" />
        <Container className="fg-cinema-content">
          <div className="fg-edition-line"><p>Franchise Growth</p><p>{fgHero.tagline}</p></div>
          <h1 id="fg-title" className="fg-editorial-title"><span>{fgHero.title}</span><span className="hero-title-accent">{fgHero.titleAccent}</span></h1>
          <div className="fg-hero-conversion">
            <div className="fg-hero-introduction"><p>{fgHero.lead}</p><p>{fgHero.body}</p></div>
            <div className="fg-hero-actions">
              <Button href={fgHero.primary.href} variant="lime" size="lg" arrow>{fgHero.primary.label}</Button>
              <Link href={fgHero.secondary.href} className="fg-hero-inquiry">{fgHero.secondary.label}<Icon name="arrow" /></Link>
            </div>
          </div>
        </Container>
      </div>

      <div ref={sequenceRef} className="fg-scroll-sequence" data-pinned="false">
        <div ref={panelRef} className="fg-sequence-sticky">
          <Container>
            <div className="fg-sequence-heading">
              <h2>Look inside your system</h2>
              <span className="fg-sequence-count">0{active + 1}<span> / 03</span></span>
            </div>
            <div className="fg-system-workspace">
              <div className="fg-lens-navigation">
                <div aria-label="Explore the franchise system" className="fg-lens-controls">
                  {lenses.map((lens, index) => (
                    <button key={lens.zone} type="button" aria-pressed={active === index} aria-controls={descriptionId} onClick={() => selectStage(index)}>
                      <span className="fg-lens-indicator" aria-hidden="true" /><span>{lens.name}</span><Icon name="right" />
                    </button>
                  ))}
                </div>
                <Link href="#score" className="fg-diagnostic-link">Discover the four readiness pillars<Icon name="arrow" /></Link>
              </div>
              <div className="fg-cutaway-stage">
                <SystemCutaway active={lenses[active].zone} />
                <p className="fg-cutaway-caption">A connected view of your business. Powered by PerformANT AI.</p>
              </div>
              <div id={descriptionId} className="fg-lens-description" aria-live={pinned ? 'off' : 'polite'}>
                <h3>{lenses[active].label}</h3><p>{lenses[active].detail}</p>
              </div>
            </div>
            <div className="fg-sequence-footer">
              <p>{pinned ? (active === 2 ? 'Continue scrolling to your System Readiness Score' : 'Scroll to explore the next dimension') : 'Select a dimension to explore your system'}</p>
              <div className="fg-sequence-track" aria-hidden="true"><span style={pinned ? undefined : { transform: 'scaleX(' + ((active + 1) / lenses.length) + ')' }} /></div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
