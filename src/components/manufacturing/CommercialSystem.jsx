import { useCallback, useId, useRef, useState } from 'react';
import { commercialChallenges, manufacturing } from '../../data/manufacturing';
import { Container } from '../ui';
import { useManufacturingMotion } from './useManufacturingMotion';

export function CommercialSystem() {
  const [active, setActive] = useState(0);
  const paths = useRef([]);
  const organizeConnections = useCallback((progress) => {
    commercialChallenges.forEach((challenge, index) => {
      const x = challenge.x + challenge.dx * (1 - progress);
      const y = challenge.y + challenge.dy * (1 - progress);
      paths.current[index]?.setAttribute('d', 'M' + x + ' ' + y + ' Q400 ' + y + ' 400 285');
    });
  }, []);
  const {ref} = useManufacturingMotion(organizeConnections);
  const id = useId();
  return <section ref={ref} id="commercial-system" className="mfg-complexity mfg-section" aria-labelledby="mfg-complexity-title"><Container>
    <div className="mfg-section-heading"><span className="mfg-section-number" aria-hidden="true">02</span><h2 id="mfg-complexity-title">Built for Mid-Tier<br/>Food & Beverage<br/>Manufacturers</h2></div>
    <div className="mfg-complexity-copy">{manufacturing.introduction.map(p=><p key={p}>{p}</p>)}</div>
    <div className="mfg-system-experience">
      <div className="mfg-system-map" aria-hidden="true"><svg viewBox="0 0 800 580">
        <defs><pattern id={id+'-grid'} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" strokeOpacity=".07"/></pattern></defs>
        <rect width="800" height="580" fill={'url(#'+id+'-grid)'}/>
        {commercialChallenges.map((c,i)=><g key={c.title} className={active===i?'mfg-system-branch is-active':'mfg-system-branch'}>
          <path ref={el=>paths.current[i]=el} d={'M'+c.x+' '+c.y+' Q400 '+c.y+' 400 285'} pathLength="1"/>
          <g className="mfg-system-node" style={{'--scatter-x':c.dx+'px','--scatter-y':c.dy+'px'}}><circle cx={c.x} cy={c.y} r="36"/><text x={c.x} y={c.y+5} textAnchor="middle">{String(i+1).padStart(2,'0')}</text></g>
        </g>)}
        <circle cx="400" cy="285" r="84" className="mfg-system-center"/><circle cx="400" cy="285" r="102" className="mfg-system-orbit"/>
        <text x="400" y="278" textAnchor="middle" className="mfg-map-title">Your commercial</text><text x="400" y="302" textAnchor="middle" className="mfg-map-title">system</text>
      </svg><span className="mfg-diagram-note">One connected business. Five commercial pressures.</span></div>
      <div className="mfg-challenge-explorer"><p className="mfg-small-label">Explore the connections</p><div className="mfg-challenge-controls" aria-label="Commercial challenges">{commercialChallenges.map((c,i)=><button key={c.title} aria-pressed={active===i} aria-controls={id+'-detail'} onClick={()=>setActive(i)} onFocus={()=>setActive(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i);}}><span>{String(i+1).padStart(2,'0')}</span>{c.title}<span aria-hidden="true">↗</span></button>)}</div><div id={id+'-detail'} className="mfg-challenge-detail" aria-live="polite"><h3>{commercialChallenges[active].title}</h3><p>{commercialChallenges[active].detail}</p></div></div>
    </div>
  </Container></section>;
}

