import { useId, useState } from 'react';
import { diagnosticSteps } from '../../data/content';
import { Container, Button } from '../ui';
const stages=[
  {name:'Business inputs',caption:'Start with the evidence.',body:'Operating data, financial information, leadership perspectives, and the realities of your system provide the starting point.',items:['Operations','Financials','Brand & customers','Leadership']},
  {name:'Analysis',caption:'Connect the signals.',body:diagnosticSteps[0].body,items:['Patterns','Gaps','Relationships','Benchmarks']},
  {name:'Readiness insights',caption:'See where you stand.',body:diagnosticSteps[1].body,items:['Operating performance','Brand & demand','Expansion capability','Enterprise readiness']},
  {name:'Strategic action',caption:'Prioritize. Align. Execute.',body:diagnosticSteps[3].body,items:['Priorities','Communication Playbook','Leadership alignment','Implementation']}
];
export function Performant(){
  const [active,setActive]=useState(0);
  const id=useId();
  return <section className="ai-chapter" aria-labelledby={id+'-title'}><Container>
    <div className="chapter-intro"><h2 id={id+'-title'}>Intelligence is the start.<br/>Action is the difference.</h2><p>PerformANT AI connects business diagnostics with the experience of executives who know how to act on them.</p></div>
    <div className="workflow-controls" aria-label="Explore the diagnostic workflow">{stages.map((s,i)=><button key={s.name} aria-pressed={i===active} aria-controls={id+'-panel'} onClick={()=>setActive(i)}><span>0{i+1}</span>{s.name}<span aria-hidden="true">→</span></button>)}</div>
    <div className="workflow-panel" id={id+'-panel'} aria-live="polite">
      <div className="workflow-graphic" aria-hidden="true"><div className="workflow-inputs">{stages[active].items.map((s,i)=><span key={s} style={{'--item':i}}>{s}</span>)}</div><svg viewBox="0 0 200 260" preserveAspectRatio="none"><path d="M0 25 C100 25 80 130 200 130 M0 95 C100 95 80 130 200 130 M0 165 C100 165 80 130 200 130 M0 235 C100 235 80 130 200 130" pathLength="1"/></svg><div className="workflow-core">PerformANT<span>AI</span></div></div>
      <div className="workflow-copy"><p className="workflow-label">PerformANT AI / {stages[active].name}</p><h3>{stages[active].caption}</h3><p>{stages[active].body}</p><p>{diagnosticSteps[2].body}</p><Button href="#contact" variant="dark" arrow>Discuss your business</Button></div>
    </div>
    <p className="workflow-note">An explanation of our diagnostic process. This is not a live AI assessment.</p>
  </Container></section>;
}
