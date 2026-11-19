import { ScoreCard } from '../shared/ScoreCard';
import { ScrollPin } from '../shared/ScrollPin';
import { Button, Container } from '../ui';
export function Diagnostics(){
 return <section id="diagnostics" className="diagnostic-chapter" aria-labelledby="diag-title"><ScrollPin steps={4}><Container>
  <div className="diagnostic-layout"><div className="diagnostic-intro"><p className="section-caption">System Readiness Score™</p><h2 id="diag-title">Growth is connected.<br/>Your diagnosis<br/>should be, too.</h2><p>Every engagement starts with an X-ray of your business. Powered by PerformANT AI, our System Readiness Score examines four dimensions to reveal how your whole system performs.</p><p>Find the gaps, understand the relationships, and identify where to focus next. Your dedicated SHG team then works alongside leadership to turn those insights into transformation.</p><Button href="#contact" variant="dark" arrow>Get Your System Readiness Score</Button><span className="explore-hint">Select a dimension to explore the framework</span></div><ScoreCard/></div>
 </Container></ScrollPin></section>;
}
