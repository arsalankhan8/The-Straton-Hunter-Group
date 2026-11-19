import { useState } from 'react';
import { manufacturingOutcomes } from '../../data/manufacturing';
import { Container } from '../ui';
import { CommercialGraphic } from './MfgGraphics';

export function MfgOutcomes() {
  const [active,setActive]=useState(0);
  return <section id="manufacturing-results" className="mfg-outcomes mfg-section" aria-labelledby="mfg-results-title"><Container>
    <div className="mfg-results-heading"><div><p className="mfg-small-label">PROVEN COMMERCIAL IMPACT</p><h2 id="mfg-results-title">What Results<br/>Look Like</h2></div><p>Real outcomes delivered for food & beverage manufacturers.</p><span className="mfg-section-number" aria-hidden="true">05</span></div>
    <div className="mfg-outcomes-layout"><div className="mfg-outcome-index">{manufacturingOutcomes.map((o,i)=><article key={o.title} className={'mfg-outcome-row'+(i===active?' is-active':'')}><h3><button id={'mfg-outcome-trigger-'+i} aria-expanded={active===i} aria-controls={'mfg-outcome-detail-'+i} onClick={()=>setActive(active===i?null:i)}><span className="mfg-outcome-number">0{i+1}</span><span>{o.title}</span><span className="mfg-outcome-toggle" aria-hidden="true">{active===i?'−':'+'}</span></button></h3><div id={'mfg-outcome-detail-'+i} role="region" aria-labelledby={'mfg-outcome-trigger-'+i} className="mfg-outcome-reveal" inert={active!==i}><div><p>{o.body}</p><div className="mfg-outcome-mobile-art"><CommercialGraphic type={o.type}/></div></div></div></article>)}</div>
    <figure className="mfg-outcome-art"><CommercialGraphic type={manufacturingOutcomes[active??0].type}/><figcaption>{manufacturingOutcomes[active??0].annotation}</figcaption><p className="mfg-diagram-note">Conceptual illustration of commercial impact</p></figure></div>
  </Container></section>;
}

