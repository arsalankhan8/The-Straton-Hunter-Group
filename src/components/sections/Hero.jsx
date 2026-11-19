import { divisions, nav } from '../../data/content';
import { useDivision } from '../../context/DivisionContext';
import { Button, Container, Link } from '../ui';
import { useScrollProgress } from '../ma/useMaMotion';
import '../../styles/home-hero.css';

/* ---------- Orbit geometry (viewBox 1000 × 1000, stretched to the art area) ----------
   The glowing arc is an ellipse; the three divisions are placed exactly on it. */
const E = { cx: 60, cy: 780, rx: 640, ry: 700 };
const onArc = (y) => {
  const s = (y - E.cy) / E.ry;
  return { x: E.cx + E.rx * Math.sqrt(1 - s * s), y };
};
const ellipse = ({ cx, cy, rx, ry }) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
/** Arc segment of the main ellipse between two heights (upper → lower). */
const segment = (y1, y2, inset = 0) => {
  const rx = E.rx - inset;
  const ry = E.ry - inset;
  const a = (y) => {
    const s = (y - E.cy) / ry;
    return [E.cx + rx * Math.sqrt(1 - s * s), y];
  };
  const [x1] = a(y1);
  const [x2] = a(y2);
  return `M${x1.toFixed(1)} ${y1}A${rx} ${ry} 0 0 1 ${x2.toFixed(1)} ${y2}`;
};
const SPOTS = [270, 452, 646].map(onArc);
/** Fine tick ring just inside the glowing arc; every fourth tick is longer. */
const TICKS = Array.from({ length: 34 }, (_, i) => {
  const y = 140 + i * 24;
  const s = (y - E.cy) / (E.ry - 46);
  if (Math.abs(s) >= 1) return null;
  const x = E.cx + (E.rx - 46) * Math.sqrt(1 - s * s);
  return `M${x.toFixed(1)} ${y}h${i % 4 === 0 ? -16 : -8}`;
}).filter(Boolean);
const pct = (v) => `${v / 10}%`;
/** Short names keep the hero light; the Expertise section carries the full titles. */
const SHORT = { franchise: 'Franchise Growth', manufacturing: 'Manufacturing', ma: 'M&A Advisory' };

export function Hero() {
  const ref = useScrollProgress({ mode: 'exit' });
  const { goToDivision } = useDivision();
  return (
    <section ref={ref} id="top" className="hh surface-dark" aria-labelledby="hero-title">
      {/* Orbital art */}
      <div className="hh-orbit">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="hh-sphere" cx="0.32" cy="0.62" r="0.68">
              <stop offset="0" stopColor="#1b2a4a" stopOpacity=".55" />
              <stop offset=".72" stopColor="#101b33" stopOpacity=".35" />
              <stop offset="1" stopColor="#0a1326" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hh-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a4ec4b" stopOpacity="0" />
              <stop offset=".3" stopColor="#c9f58f" stopOpacity=".7" />
              <stop offset=".42" stopColor="#ecffd2" stopOpacity="1" />
              <stop offset=".7" stopColor="#a4ec4b" stopOpacity=".85" />
              <stop offset="1" stopColor="#a4ec4b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hh-sweep" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset=".55" stopColor="#ffffff" stopOpacity=".22" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="hh-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          <path d={ellipse({ cx: -40, cy: 760, rx: 600, ry: 790 })} className="hh-sphere" />
          <path d={ellipse({ cx: E.cx, cy: E.cy, rx: E.rx + 150, ry: E.ry + 170 })} className="hh-ring hh-ring-outer" />
          <path d={ellipse(E)} className="hh-ring" />
          <path d={TICKS.join('')} className="hh-ticks" />
          <path d="M240 1000C520 860 760 640 1000 470" className="hh-sweep" />

          <path d={segment(150, 980)} className="hh-arc-glow" filter="url(#hh-blur)" pathLength="1" />
          <path d={segment(150, 980)} className="hh-arc" pathLength="1" />
        </svg>

        <span className="hh-node" style={{ left: pct(SPOTS[1].x), top: pct(SPOTS[1].y) }} aria-hidden="true" />

        <nav className="hh-divisions" aria-label="Our divisions">
          {divisions.map((d, i) => (
            <Link
              key={d.key}
              href="#expertise"
              onClick={() => goToDivision(d.key)}
              className="hh-division"
              style={{ left: pct(SPOTS[i].x), top: pct(SPOTS[i].y), '--i': i }}
            >
              <span className="hh-division-arm" aria-hidden="true">
                <span>{d.num}</span>
              </span>
              <span className="hh-division-title">{SHORT[d.key] || d.title}</span>
            </Link>
          ))}
        </nav>
      </div>

      <Container className="hh-shell">
        <div className="hh-copy">
          <p className="hh-eyebrow">The StratonHunter Group</p>
          <h1 id="hero-title" className="hh-title">
            <span className="hh-line is-muted" style={{ '--i': 0 }}>
              <span>Where Others</span>
            </span>
            <span className="hh-line is-muted" style={{ '--i': 1 }}>
              <span>Advise.</span>
            </span>
            <span className="hh-line" style={{ '--i': 2 }}>
              <span>
                We <span className="hero-title-accent">Transform.</span>
              </span>
            </span>
          </h1>

          <p className="hh-mantra">
            <span className="hh-dot" aria-hidden="true" /> Listen. Learn. Act.
          </p>
          <p className="hh-lede">
            We help franchise systems, consumer brands, manufacturers, and investors turn operational insight into stronger performance and
            enterprise value.
          </p>
          <div className="hh-action">
            <Button href={nav.cta.href} variant="lime" size="lg" arrow>
              Book a Discovery Call
            </Button>
          </div>

          {/* Phones and tablets: the divisions as a list (the orbit labels are desktop only). */}
          <nav className="hh-divisions-list" aria-label="Our divisions">
            {divisions.map((d) => (
              <Link key={d.key} href="#expertise" onClick={() => goToDivision(d.key)}>
                <span className="hh-division-num">{d.num}</span>
                <span>{SHORT[d.key] || d.title}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}
