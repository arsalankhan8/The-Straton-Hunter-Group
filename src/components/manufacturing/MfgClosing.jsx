import { manufacturing } from '../../data/manufacturing';
import { Container, Button } from '../ui';
import { useManufacturingMotion } from './useManufacturingMotion';

export function MfgClosing() {
  const {ref,entered}=useManufacturingMotion();
  return <section ref={ref} id="manufacturing-contact" className={'mfg-closing mfg-section surface-dark'+(entered?' is-entered':'')} aria-labelledby="mfg-closing-title"><Container>
    <div className="mfg-closing-top"><span>The intelligence behind growth.</span><span>StratonHunter · Manufacturing</span></div>
    <div className="mfg-closing-composition"><div><h2 id="mfg-closing-title">Your Next Stage<br/>of Growth Starts<br/>with Clarity.</h2><p>Discover where your manufacturing business can improve performance, strengthen margins, and build enterprise value.</p><div className="mfg-actions"><Button href={manufacturing.booking} variant="lime" size="lg" arrow>Book a Discovery Call</Button><Button href={manufacturing.inquiry} variant="ghostLight" size="lg">Send an Inquiry</Button></div></div><div className="mfg-closing-system" aria-hidden="true"><svg viewBox="0 0 400 480"><path d="M80 85H320V395H80ZM80 85L200 240L320 85M80 395L200 240L320 395M80 240H320M200 85V395" pathLength="1"/>{[[80,85],[320,85],[80,240],[200,85],[200,395],[320,240],[80,395],[320,395]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5"/>)}<circle cx="200" cy="240" r="27" className="mfg-closing-core"/></svg><p>One system.<br/>A clear direction.</p></div></div>
  </Container></section>;
}

