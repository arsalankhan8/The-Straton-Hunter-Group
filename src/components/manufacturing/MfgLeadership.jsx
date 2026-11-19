import { manufacturing } from '../../data/manufacturing';
import { Container } from '../ui';
import { useManufacturingMotion } from './useManufacturingMotion';

export function MfgLeadership() {
  const { ref, entered } = useManufacturingMotion();
  return <section ref={ref} id="manufacturing-leadership" className={'mfg-leadership mfg-section surface-dark'+(entered?' is-entered':'')} aria-labelledby="mfg-leadership-title"><Container>
    <div className="mfg-section-heading"><span className="mfg-section-number" aria-hidden="true">03</span><h2 id="mfg-leadership-title"><span>Executive Leadership.</span><span>Commercial Intelligence.</span><span>Real Results.</span></h2></div>
    <div className="mfg-leadership-rule" aria-hidden="true"/>
    <div className="mfg-leadership-intro"><p>{manufacturing.leadership}</p><span className="mfg-editorial-aside">We don’t just advise.<br/>We work alongside you.</span></div>
    <div className="mfg-leader-profile"><div className="mfg-leader-nameplate" role="img" aria-label="Kim Cunningham editorial nameplate; portrait not supplied"><span className="mfg-nameplate-initials" aria-hidden="true">KC</span><span className="mfg-nameplate-lines" aria-hidden="true"/><span className="mfg-nameplate-note">Manufacturing leadership</span></div><div className="mfg-leader-biography"><p className="mfg-small-label">The experience behind your roadmap</p><h3>Kim Cunningham</h3><p className="mfg-leader-role">Managing Partner, Manufacturing</p><p>{manufacturing.biography}</p><div className="mfg-leader-disciplines"><span>Commercial strategy</span><span>P&L management</span><span>Category & innovation</span></div></div></div>
  </Container></section>;
}

