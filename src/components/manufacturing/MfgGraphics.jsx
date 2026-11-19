import { useId } from 'react';
import { manufacturing } from '../../data/manufacturing';

/** Original technical illustrations, not company data or stock industry photography. */
export function CommercialGraphic({type}) {
  return <svg key={type} viewBox="0 0 500 360" className="mfg-commercial-graphic" aria-hidden="true">
    <path d="M30 300H470M30 60H470M100 30V330M250 30V330M400 30V330" className="mfg-art-grid"/>
    {type==='pricing'&&<g>{[0,1,2,3].map((i)=><g key={i}><path d={'M70 '+(110+i*48)+'H'+(210+i*55)+'V'+(145+i*48)+'H70Z'} className="mfg-art-band"/><circle cx={210+i*55} cy={127+i*48} r="5" className="mfg-art-dot"/></g>)}<path d="M115 70H420V310" className="mfg-art-line"/></g>}
    {type==='channels'&&<g>{[[105,80],[105,180],[105,280],[395,80],[395,180],[395,280]].map(([x,y],i)=><g key={i}><path d={'M250 180Q'+x+' 180 '+x+' '+y} className="mfg-art-line"/><rect x={x-27} y={y-22} width="54" height="44" className="mfg-art-band"/></g>)}<circle cx="250" cy="180" r="35" className="mfg-art-core"/></g>}
    {type==='sales'&&<g>{[0,1,2,3].map(i=><g key={i}><rect x={55+i*105} y={100+i%2*60} width="75" height="90" className="mfg-art-band"/>{i<3&&<path d={'M'+(130+i*105)+' '+(145+i%2*60)+'H'+(150+i*105)+'V'+(145+(i+1)%2*60)+'H'+(160+i*105)} className="mfg-art-line"/>}</g>)}<path d="M55 280H445" className="mfg-art-line"/></g>}
    {type==='segments'&&<g>{Array.from({length:9},(_,i)=><rect key={i} x={125+i%3*90} y={65+Math.floor(i/3)*80} width="70" height="60" className={i===4?'mfg-art-core':'mfg-art-band'}/>)}<path d="M100 55V310H405" className="mfg-art-line"/></g>}
  </svg>;
}

export function IndustryArtwork({type}) {
  const id=useId();
  if(type==='beverage')return <img src={manufacturing.image} alt="Beverage bottles on an automated production line" loading="lazy" width="1536" height="1024"/>;
  return <svg viewBox="0 0 600 440" className={'mfg-industry-art mfg-art-'+type} role="img" aria-labelledby={id+'-title'}>
    <title id={id+'-title'}>{type==='cpg'?'Technical illustration of packaged goods on a production conveyor':type==='bakery'?'Technical illustration of a commercial bakery production line':'Abstract illustration of connected enterprise value'}</title>
    <defs><pattern id={id+'-pattern'} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" strokeOpacity=".07"/></pattern></defs>
    <rect width="600" height="440" fill={'url(#'+id+'-pattern)'}/>
    {type==='cpg'&&<g>{[0,1,2,3].map(i=><g key={i} transform={'translate('+(80+i*112)+' '+(85+(i%2)*35)+')'}><path d="M0 35L25 0H90L65 35Z" className="mfg-package-top"/><path d="M0 35H65V210H0Z" className="mfg-package-front"/><path d="M65 35L90 0V175L65 210Z" className="mfg-package-side"/><path d="M12 75H52M12 90H42M12 175H52" className="mfg-art-line"/></g>)}<path d="M35 345H565M35 375H565" className="mfg-conveyor"/>{[70,140,210,280,350,420,490,560].map(x=><circle key={x} cx={x} cy="360" r="10" className="mfg-art-wheel"/>)}</g>}
    {type==='bakery'&&<g><path d="M40 260L330 100L565 235L275 395Z" className="mfg-bakery-belt"/>{Array.from({length:12},(_,i)=><g key={i} transform={'translate('+(110+(i%4)*75+Math.floor(i/4)*45)+' '+(250-(i%4)*40+Math.floor(i/4)*26)+') rotate(-28)'}><rect x="-24" y="-12" width="60" height="30" rx="14" className="mfg-bakery-loaf"/><path d="M-8 -6L-2 10M6 -6L12 10M20 -6L26 10" className="mfg-art-line"/></g>)}<path d="M40 290L275 425L565 265M85 310V365M510 300V355" className="mfg-conveyor"/></g>}
    {type==='transaction'&&<g>{[0,1,2,3].map(i=><g key={i}><path d={'M110 '+(135+i*50)+'L300 '+(40+i*50)+'L490 '+(135+i*50)+'L300 '+(230+i*50)+'Z'} className="mfg-enterprise-layer"/><circle cx="300" cy={40+i*50} r="5" className="mfg-art-dot"/></g>)}<path d="M110 135V285M490 135V285M300 40V380" className="mfg-art-line"/></g>}
  </svg>;
}

