import { manufacturing } from '../../data/manufacturing';
import { Button, Container, Link } from '../ui';
import { useManufacturingMotion } from './useManufacturingMotion';

export function MfgHero() {
  const { ref } = useManufacturingMotion();
  return <section ref={ref} id="top" className="mfg-hero surface-dark" aria-labelledby="mfg-title">
    <div className="mfg-hero-grid" aria-hidden="true"/>
    <Container className="mfg-hero-shell">
      <div className="mfg-hero-meta"><p>STRATONHUNTER · MANUFACTURING</p><span>The intelligence behind growth.</span></div>
      <div className="mfg-hero-composition">
        <div className="mfg-hero-statement"><h1 id="mfg-title"><span>Your</span><span>Manufacturing</span><span>Business.</span><span className="hero-title-accent">Optimized.</span></h1><p className="mfg-hero-mantra">Listen. Learn. Communicate.</p></div>
        <figure className="mfg-hero-visual"><img src={manufacturing.image} alt="Bottled beverages moving through a food and beverage production line" width="1536" height="1024" fetchPriority="high"/><figcaption><span>Commercial intelligence.<br/>Built for the production floor.</span><span aria-hidden="true">↗</span></figcaption><svg viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true"><path d="M15 30H470V570H30V180H180" pathLength="1"/><circle cx="180" cy="180" r="5"/></svg></figure>
      </div>
      <div className="mfg-hero-bottom"><p>{manufacturing.description}</p><div className="mfg-actions"><Button href={manufacturing.booking} variant="lime" arrow>Book a Discovery Call</Button><Button href={manufacturing.inquiry} variant="ghostLight">Send an Inquiry</Button></div></div>
      <nav className="mfg-chapter-nav" aria-label="Manufacturing page chapters"><Link href="#commercial-system">The commercial system</Link><Link href="#manufacturing-roadmap">Your roadmap</Link><Link href="#manufacturing-results">Commercial impact</Link><Link href="#manufacturing-industries">Who we work with</Link></nav>
    </Container>
  </section>;
}

