import { useState } from 'react';
import { manufacturing, manufacturingIndustries } from '../../data/manufacturing';
import { Container, ArrowLink } from '../ui';
import { IndustryArtwork } from './MfgGraphics';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';

export function MfgIndustries() {
  const [active,setActive]=useState(0);
  const desktop = useMediaQuery(MQ.lg);
  return <section id="manufacturing-industries" className="mfg-industries mfg-section" aria-labelledby="mfg-industries-title"><Container>
    <div className="mfg-industry-heading"><p className="mfg-small-label">BUILT FOR THE LEADERS</p><h2 id="mfg-industries-title">Building Great<br/>Manufacturing Businesses</h2><p>We work with owners, CEOs, and leadership teams of mid-tier food & beverage manufacturers who are committed to building maximum commercial performance and enterprise value.</p></div>
    <div className="mfg-industry-layout"><div className="mfg-industry-index">{manufacturingIndustries.map((item,i)=><article key={item.title} className={'mfg-industry-row'+(active===i?' is-active':'')} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i);}} onFocus={()=>setActive(i)}><h3><button aria-expanded={!desktop||active===i} aria-controls={'mfg-industry-detail-'+i} onClick={()=>setActive(i)}><span>0{i+1}</span><span>{item.title}</span><span aria-hidden="true">↗</span></button></h3><div id={'mfg-industry-detail-'+i} className="mfg-industry-description" inert={desktop&&active!==i}><p>{item.body}</p><ArrowLink href={manufacturing.ma}>Talk to our M&A team</ArrowLink><figure className="mfg-industry-mobile-image"><IndustryArtwork type={item.type}/><figcaption>{item.caption}</figcaption></figure></div></article>)}</div>
    <figure className="mfg-industry-feature" key={active}><div className="mfg-industry-media"><IndustryArtwork type={manufacturingIndustries[active].type}/></div><figcaption><span>{manufacturingIndustries[active].caption}</span><span aria-hidden="true">0{active+1} / 04</span></figcaption></figure></div>
  </Container></section>;
}

