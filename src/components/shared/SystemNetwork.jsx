import { useRef } from 'react';
const nodes = [[250,60],[390,140],[405,300],[250,390],[90,300],[100,140],[250,225],[180,150],[325,285],[160,295],[330,150],[250,320]];
const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[0,7],[7,5],[7,6],[1,10],[10,6],[10,2],[2,8],[8,6],[8,3],[3,11],[11,6],[11,4],[4,9],[9,6],[9,5]];
export function SystemNetwork() {
  const ref = useRef(null);
  function move(e) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || e.pointerType === 'touch') return;
    const box = e.currentTarget.getBoundingClientRect();
    ref.current.style.transform = 'perspective(900px) rotateY('+((e.clientX-box.left-box.width/2)/45)+'deg) rotateX('+(-(e.clientY-box.top-box.height/2)/45)+'deg)';
  }
  return <div className="network-space" onPointerMove={move} onPointerLeave={()=>{ref.current.style.transform='none';}}>
    <svg ref={ref} viewBox="0 0 500 450" aria-hidden="true" className="system-network">
      <defs><radialGradient id="network-glow"><stop stopColor="#76c11f" stopOpacity=".18"/><stop offset="1" stopColor="#76c11f" stopOpacity="0"/></radialGradient></defs>
      <circle cx="250" cy="225" r="220" fill="url(#network-glow)"/>
      {[110,175,220].map(r=><circle key={r} cx="250" cy="225" r={r} className="network-orbit"/>)}
      {edges.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} pathLength="1" className="network-edge" style={{animationDelay:i*35+'ms'}}/>)}
      {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===6?15:6} className={i===6?'network-core':'network-node'}/>{i===6&&<circle cx={x} cy={y} r="30" className="network-orbit"/>}</g>)}
      <g className="network-label"><text x="250" y="34" textAnchor="middle">Performance</text><text x="424" y="329" textAnchor="end">Growth</text><text x="64" y="329">Value</text></g>
    </svg>
  </div>;
}
