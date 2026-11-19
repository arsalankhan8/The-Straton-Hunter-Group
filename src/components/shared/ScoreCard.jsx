import { useCallback, useId, useRef, useState } from 'react';
import { pillars } from '../../data/content';
import { useScrollFrame } from '../../hooks/useScrollY';
import { scrollPinTo, usePin } from './ScrollPin';
const details = [
  {question:'Can your operating model deliver consistently?',body:'Examine unit economics, franchisee profitability, operating standards, and head office effectiveness. Understand how everyday execution supports the wider system.',signals:['Unit economics','Operational consistency','Head office capability'],relation:'Consistent execution protects the brand and creates a foundation for expansion.'},
  {question:'Is your brand creating sustainable demand?',body:'Explore brand relevance, customer experience, and the commercial signals behind demand. Identify where your proposition is strong and where it needs to evolve.',signals:['Brand relevance','Customer experience','Demand generation'],relation:'Demand supports unit performance and determines where growth can be sustained.'},
  {question:'Is the system built for its next stage?',body:'Assess the people, processes, technology, and development infrastructure required to scale. Find the constraints before they become more expensive at a larger footprint.',signals:['Development infrastructure','People & processes','Technology readiness'],relation:'Expansion depends on operating discipline, brand strength, and financial capacity.'},
  {question:'Will the business stand up to investor scrutiny?',body:'Connect financial visibility, governance, organizational structure, and transaction preparedness. Understand the foundations that support enterprise value.',signals:['Financial visibility','Governance','Transaction preparedness'],relation:'Enterprise readiness brings the operating, commercial, and growth story together.'},
];
const positions = [[250,65],[435,250],[250,435],[65,250]];
export function ScoreCard({title='System Readiness Score™',badge='Delivered in 4–6 weeks',description='Explore the four connected dimensions of business readiness.',className=''}) {
  const rootRef = useRef(null);
  const lastStage = useRef(0);
  const [scrollStage,setScrollStage] = useState(0);
  const [manual,setManual] = useState(null);
  const id = useId();
  const pin = usePin();
  const pinned = !!pin?.pinned;
  // Pinned (desktop): the section holds still and the scroll distance plays the four dimensions.
  // Otherwise: they advance while the diagram is fully on screen.
  // Hover, focus, or a click takes over until scrolling reaches the next dimension.
  useScrollFrame(useCallback(()=>{
    const vh = window.innerHeight;
    let p;
    if(pinned){
      const t = pin.trackRef.current?.getBoundingClientRect();
      if(!t) return;
      p = -t.top / Math.max(1, t.height - vh);
    } else {
      const map = rootRef.current?.querySelector('.readiness-map')?.getBoundingClientRect();
      if(!map) return;
      const header = 84;
      p = (vh - map.height - map.top) / Math.max(1, vh - map.height - header);
    }
    const next = Math.max(0, Math.min(3, Math.floor(p*4)));
    if(next!==lastStage.current){ lastStage.current = next; setScrollStage(next); setManual(null); }
  },[pinned,pin]));
  const active = manual ?? scrollStage;
  const setActive = setManual;
  const item = details[active];
  return <div ref={rootRef} className={'readiness surface-dark '+className}>
    <div className="readiness-heading"><h3>{title}</h3>{badge&&<span>{badge}</span>}</div>
    {description&&<p className="readiness-description">{description}</p>}
    <div className="readiness-map">
      <svg viewBox="0 0 500 500" aria-hidden="true">
        {[75,130,185].map(r=><circle key={r} cx="250" cy="250" r={r} className="readiness-ring"/>)}
        <path d="M250 65 435 250 250 435 65 250Z" className="readiness-boundary"/>
        {positions.map(([x,y],i)=><g key={i} className={active===i?'pillar-path selected':'pillar-path'}><line x1="250" y1="250" x2={x} y2={y}/><circle cx={x} cy={y} r="12"/><circle cx={x} cy={y} r="24" className="pillar-halo"/></g>)}
        <path d={'M'+positions[active].join(' ')+' L250 250 L'+positions[(active+1)%4].join(' ')} className="readiness-connection"/>
        <circle cx="250" cy="250" r="47" className="readiness-center"/><text x="250" y="247" textAnchor="middle" className="map-center-label">System</text><text x="250" y="267" textAnchor="middle" className="map-center-label">readiness</text>
      </svg>
      <div className="pillar-controls" aria-label="Explore readiness pillars">{pillars.map((p,i)=><button key={p} type="button" aria-pressed={i===active} aria-controls={id+'-detail'} onClick={()=>{ if(pinned) scrollPinTo(pin.trackRef.current,i,4); else setActive(i); }} onFocus={()=>setActive(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i);}} className={'pillar-control pillar-'+i+(active===i?' selected':'')}>{p}</button>)}</div>
    </div>
    <div id={id+'-detail'} className="pillar-detail">
      <div className="readiness-progress"><span className="readiness-progress-count">{String(active+1).padStart(2,'0')} / 04</span><span className="readiness-progress-bars" aria-hidden="true">{details.map((_,i)=><span key={i} className={i<=active?'is-on':''}/>)}</span><span className="readiness-progress-hint">Scroll or select a dimension</span></div>
      <div key={active} className="pillar-swap"><h4>{item.question}</h4><p>{item.body}</p><ul>{item.signals.map(s=><li key={s}>{s}</li>)}</ul><p className="pillar-relation">{item.relation}</p></div></div>
    <p className="diagram-note">Conceptual framework · No business scores are shown</p>
  </div>;
}
