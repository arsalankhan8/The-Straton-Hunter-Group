import { useCallback, useId, useRef, useState } from 'react';
import { manufacturingStages, performanceAreas } from '../../data/manufacturing';
import { useScrollFrame } from '../../hooks/useScrollY';
import { Container, Link } from '../ui';

const points = Array.from({length:20},(_,i)=>({x:55+((i*131)%475),y:65+((i*97)%325)}));
export function roadmapPoint(stage,i) {
  if(stage===0)return points[i];
  if(stage===1){const group=i%4;const angle=(Math.floor(i/4)/5)*Math.PI*2;return {x:160+(group%2)*230+Math.cos(angle)*48,y:140+Math.floor(group/2)*200+Math.sin(angle)*48};}
  if(stage===2)return {x:75+(i%5)*110,y:100+Math.floor(i/5)*95-(i%5)*10};
  return {x:325+(i%4)*57,y:100+Math.floor(i/4)*66};
}

export function RoadmapVisual({ stage, compact=false }) {
  const id=useId();
  return <figure className={'mfg-road-visual'+(compact?' mfg-road-compact':'')} data-stage={stage}>
    <div className="mfg-visual-header"><span>{manufacturingStages[stage].title}</span><span>0{stage+1} / 04</span></div>
    <svg viewBox="0 0 600 480" aria-hidden="true">
      <defs><marker id={id+'-arrow'} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="currentColor"/></marker></defs>
      <path d="M40 50H560V430H40ZM40 145H560M40 240H560M40 335H560M170 50V430M300 50V430M430 50V430" className="mfg-road-grid"/>
      {stage===3&&performanceAreas.map((label,i)=><g key={label}><text x="55" y={105+i*66} className="mfg-road-metric">{label}</text><path d={'M55 '+(125+i*66)+'H550'} className="mfg-road-grid"/></g>)}
      {points.map((_,i)=>{
        const p=roadmapPoint(stage,i);
        const next=roadmapPoint(stage,Math.min(19,i+1));
        const center=stage===1?{x:160+((i%4)%2)*230,y:140+Math.floor((i%4)/2)*200}:stage===0?{x:300,y:240}:next;
        return <g key={i}><path d={'M'+p.x+' '+p.y+'L'+center.x+' '+center.y} className={'mfg-road-connection'+(stage===3?' is-hidden':'')} markerEnd={stage===2&&i%5<4?'url(#'+id+'-arrow)':undefined}/><g className="mfg-road-signal" style={{transform:'translate('+p.x+'px,'+p.y+'px)'}}><circle r={stage===1&&i<4?10:5} className={i%4===0?'is-priority':''}/><circle r="13" className="mfg-signal-halo"/></g></g>;
      })}
      {stage===0&&<g><circle cx="300" cy="240" r="33" className="mfg-road-hub"/><text x="300" y="245" textAnchor="middle" className="mfg-road-hub-label">SHG</text></g>}
      {stage===1&&[[160,140],[390,140],[160,340],[390,340]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="21" className="mfg-road-hub"/><text x={x} y={y+5} textAnchor="middle" className="mfg-road-hub-label">{i+1}</text></g>)}
    </svg>
    <figcaption><span>{manufacturingStages[stage].graphic}</span><small>Conceptual process · No client data shown</small></figcaption>
  </figure>;
}

export function MfgRoadmap() {
  const [active,setActive]=useState(0);
  const sections=useRef([]);
  useScrollFrame(useCallback(()=>{
    const target=window.innerHeight*.48;
    let current=0;
    sections.current.forEach((el,i)=>{if(el&&el.getBoundingClientRect().top<=target)current=i;});
    setActive(current);
  },[]));
  return <section id="manufacturing-roadmap" className="mfg-roadmap mfg-section" aria-labelledby="mfg-roadmap-title"><Container>
    <div className="mfg-roadmap-intro"><div className="mfg-section-heading"><span className="mfg-section-number" aria-hidden="true">04</span><h2 id="mfg-roadmap-title">Where the<br/>Roadmap Takes You</h2></div><p>Every StratonHunter Manufacturing engagement begins with your System Readiness Score. What comes next is a structured, proven process — built around four stages that take you from insight to measurable results.</p></div>
    <nav className="mfg-road-progress" aria-label="Manufacturing roadmap stages" style={{'--active-stage':active}}>{manufacturingStages.map((s,i)=><Link key={s.key} href={'#mfg-stage-'+s.key} aria-current={i===active?'step':undefined}><span>0{i+1}</span>{s.title}<span className="mfg-progress-dot" aria-hidden="true"/></Link>)}</nav>
    <div className="mfg-roadmap-layout"><div className="mfg-roadmap-stories">{manufacturingStages.map((s,i)=><article key={s.key} ref={el=>sections.current[i]=el} id={'mfg-stage-'+s.key} className={'mfg-road-stage'+(active===i?' is-active':'')} aria-labelledby={'mfg-stage-title-'+s.key}><span className="mfg-road-stage-number" aria-hidden="true">0{i+1}</span><div className="mfg-road-stage-copy"><p className="mfg-small-label">{s.annotation}</p><h3 id={'mfg-stage-title-'+s.key}>{s.title}</h3><p className="mfg-road-summary">{s.summary}</p>{s.body&&<p>{s.body}</p>}{s.items.length>0&&<ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul>}</div><RoadmapVisual stage={i} compact/></article>)}</div><div className="mfg-roadmap-sticky"><RoadmapVisual stage={active}/></div></div>
  </Container></section>;
}

