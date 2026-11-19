/* Abstract, conceptual SVG scenes for the four transaction stages (viewBox 600 × 600).
   Each scene reads one CSS variable, --s (0 → 1), so the same drawing serves
   scroll-driven desktop pinning and the simplified mobile reveal. No real
   documents, buyers, figures, or company names are depicted. */

const rand = (seed) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- 01 Prepare: scattered material aligns into one narrative ---------- */
const DOCS = Array.from({ length: 8 }, (_, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  return {
    x: 150 + col * 170,
    y: 170 + row * 82,
    dx: (rand(i + 3) - 0.5) * 300 + (col ? 60 : -60),
    dy: (rand(i + 11) - 0.5) * 260,
    r: (rand(i + 21) - 0.5) * 40,
    lines: 2 + (i % 2),
  };
});

function Prepare() {
  return (
    <g className="ma-sc ma-sc-prepare">
      <path className="ma-sc-guide" d="M110 150V500" pathLength="1" />
      <rect className="ma-sc-header" x="150" y="108" width="300" height="34" />
      <path className="ma-sc-header-line" d="M166 125H300" />
      {DOCS.map((d, i) => (
        <g key={i} className="ma-sc-doc" style={{ '--dx': `${d.dx}px`, '--dy': `${d.dy}px`, '--r': `${d.r}deg`, '--k': i }}>
          <rect x={d.x} y={d.y} width="130" height="58" />
          {Array.from({ length: d.lines }, (_, l) => (
            <path key={l} d={`M${d.x + 14} ${d.y + 18 + l * 12}H${d.x + (l === d.lines - 1 ? 70 : 112)}`} />
          ))}
        </g>
      ))}
      {DOCS.filter((_, i) => i % 2 === 0).map((d, i) => (
        <path key={i} className="ma-sc-tick" d={`M110 ${d.y + 29}H${d.x}`} pathLength="1" />
      ))}
      <text className="ma-sc-label" x="110" y="530" textAnchor="middle">Narrative</text>
    </g>
  );
}

/* ---------- 02 Identify: pathways extend from the business, then focus ---------- */
const CORE = [140, 300];
const BUYERS = [
  ...Array.from({ length: 6 }, (_, i) => {
    const a = (-80 + i * 13) * (Math.PI / 180);
    return { x: CORE[0] + Math.cos(a) * 330, y: 300 + Math.sin(a) * 230 - 10, group: 's', focus: i === 2 || i === 4 };
  }),
  ...Array.from({ length: 6 }, (_, i) => {
    const a = (14 + i * 13) * (Math.PI / 180);
    return { x: CORE[0] + Math.cos(a) * 330, y: 300 + Math.sin(a) * 230 + 10, group: 'f', focus: i === 1 || i === 3 };
  }),
];

function Identify() {
  return (
    <g className="ma-sc ma-sc-identify">
      {BUYERS.map((b, i) => (
        <path
          key={'l' + i}
          className={'ma-sc-path' + (b.focus ? ' is-focus' : '')}
          d={`M${CORE[0]} ${CORE[1]} C ${CORE[0] + 120} ${CORE[1]}, ${b.x - 140} ${b.y}, ${b.x} ${b.y}`}
          pathLength="1"
          style={{ '--k': i }}
        />
      ))}
      {BUYERS.map((b, i) => (
        <g key={'n' + i} className={'ma-sc-buyer' + (b.focus ? ' is-focus' : '')} style={{ '--k': i }}>
          <circle cx={b.x} cy={b.y} r="16" className="ma-sc-buyer-ring" />
          <circle cx={b.x} cy={b.y} r="6" />
        </g>
      ))}
      <rect className="ma-sc-core" x={CORE[0] - 34} y={CORE[1] - 34} width="68" height="68" />
      <path className="ma-sc-core-lines" d={`M${CORE[0] - 18} ${CORE[1] - 10}H${CORE[0] + 18}M${CORE[0] - 18} ${CORE[1]}H${CORE[0] + 18}M${CORE[0] - 18} ${CORE[1] + 10}H${CORE[0] + 6}`} />
      <text className="ma-sc-label" x="470" y="58" textAnchor="middle">Strategic pathways</text>
      <text className="ma-sc-label" x="470" y="560" textAnchor="middle">Financial pathways</text>
      <text className="ma-sc-label" x={CORE[0]} y={CORE[1] + 62} textAnchor="middle">Prepared business</text>
    </g>
  );
}

/* ---------- 03 Negotiate: opposing considerations converge into one structure ---------- */
const ROWS = [
  { y: 200, l: 150, r: 120, dyl: -34, dyr: 26 },
  { y: 262, l: 112, r: 168, dyl: 22, dyr: -30 },
  { y: 324, l: 172, r: 104, dyl: -18, dyr: 34 },
  { y: 386, l: 132, r: 150, dyl: 30, dyr: -20 },
];

function Negotiate() {
  return (
    <g className="ma-sc ma-sc-negotiate">
      <rect className="ma-sc-agreement" x="110" y="160" width="380" height="270" pathLength="1" />
      <path className="ma-sc-axis" d="M300 150V440" pathLength="1" />
      {ROWS.map((row, i) => (
        <g key={i}>
          <g className="ma-sc-term ma-sc-term-l" style={{ '--dx': '-96px', '--dy': `${row.dyl}px`, '--r': '-7deg', '--k': i }}>
            <rect x={300 - row.l} y={row.y} width={row.l} height="22" />
          </g>
          <g className="ma-sc-term ma-sc-term-r" style={{ '--dx': '96px', '--dy': `${row.dyr}px`, '--r': '7deg', '--k': i }}>
            <rect x="300" y={row.y} width={row.r} height="22" />
          </g>
          <circle className="ma-sc-join" cx="300" cy={row.y + 11} r="5" style={{ '--k': i }} />
        </g>
      ))}
      <text className="ma-sc-label ma-sc-side" x="150" y="128" textAnchor="middle">Seller considerations</text>
      <text className="ma-sc-label ma-sc-side" x="450" y="128" textAnchor="middle">Buyer considerations</text>
      <text className="ma-sc-label ma-sc-result" x="300" y="478" textAnchor="middle">Structured agreement</text>
    </g>
  );
}

/* ---------- 04 Close: every workstream converges into a complete structure ---------- */
const CORNERS = [
  { x: 130, y: 130, dx: -70, dy: -70, d: 'M130 210V130H210', label: 'Prepare', lx: 130, ly: 102, anchor: 'start' },
  { x: 470, y: 130, dx: 70, dy: -70, d: 'M390 130H470V210', label: 'Identify', lx: 470, ly: 102, anchor: 'end' },
  { x: 470, y: 470, dx: 70, dy: 70, d: 'M470 390V470H390', label: 'Negotiate', lx: 470, ly: 508, anchor: 'end' },
  { x: 130, y: 470, dx: -70, dy: 70, d: 'M210 470H130V390', label: 'Close', lx: 130, ly: 508, anchor: 'start' },
];

function Close() {
  return (
    <g className="ma-sc ma-sc-close">
      <path className="ma-sc-span" d="M210 130H390M470 210V390M390 470H210M130 390V210" pathLength="1" />
      <path className="ma-sc-brace" d="M130 130 300 300 470 130M130 470 300 300 470 470M300 130V470M130 300H470" pathLength="1" />
      {CORNERS.map((c, i) => (
        <g key={i} className="ma-sc-corner" style={{ '--dx': `${c.dx}px`, '--dy': `${c.dy}px`, '--k': i }}>
          <path d={c.d} />
          <circle cx={c.x} cy={c.y} r="7" />
          <text className="ma-sc-label" x={c.lx} y={c.ly} textAnchor={c.anchor}>
            {String(i + 1).padStart(2, '0')} · {c.label}
          </text>
        </g>
      ))}
      <circle className="ma-sc-seal-ring" cx="300" cy="300" r="46" pathLength="1" />
      <circle className="ma-sc-seal" cx="300" cy="300" r="30" />
      <path className="ma-sc-check" d="M287 300l9 9 17-19" pathLength="1" />
    </g>
  );
}

export const SCENES = [Prepare, Identify, Negotiate, Close];
