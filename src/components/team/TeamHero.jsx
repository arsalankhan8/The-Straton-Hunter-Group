import { team, teamPage } from '../../data/team';
import { Container, Link } from '../ui';
import { Portrait } from './Portrait';

/* The constellation: partners on the inner orbit, the wider team on the outer orbit.
   Coordinates are percentages of a square stage. */
const C = 50;
const onOrbit = (r, deg) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];
const SPOTS = [
  ...[-90, -10, 80, 170].map((d) => onOrbit(27, d)),
  ...[-55, 15, 55, 115, 160, 205, 248].map((d) => onOrbit(45, d)),
];


export function TeamHero() {
  const { hero } = teamPage;
  return (
    <section id="top" className="tm-hero surface-dark" aria-labelledby="tm-title">
      <div className="tm-hero-grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{ '--n': i }} />
        ))}
      </div>
      <p className="tm-hero-vertical" aria-hidden="true">
        The people behind the performance
      </p>

      <Container className="tm-hero-shell">
        <div className="tm-hero-copy">
          <p className="tm-eyebrow">StratonHunter · Leadership</p>
          <h1 id="tm-title" className="tm-hero-title">
            {hero.title.map((line, i) => (
              <span key={line} className="tm-mask" style={{ '--i': i }}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="tm-hero-text">{hero.description}</p>
          <p className="tm-hero-mantra">{hero.mantra}</p>
        </div>

        <div className="tm-constellation" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx={C} cy={C} r="27" className="tm-orbit" pathLength="1" />
            <circle cx={C} cy={C} r="45" className="tm-orbit tm-orbit-outer" pathLength="1" />
            {SPOTS.map(([x, y], i) => (
              <path key={i} d={`M${C} ${C}L${x} ${y}`} className="tm-spoke" pathLength="1" style={{ '--i': i }} />
            ))}
          </svg>
          <span className="tm-constellation-core">
            <strong>{team.length}</strong>
            <span>leaders</span>
          </span>
          {team.map((m, i) => (
            <Portrait
              key={m.id}
              member={m}
              decorative
              loading="eager"
              fetchPriority={i < 4 ? 'high' : undefined}
              className={'tm-orbit-portrait' + (i < 4 ? ' is-partner' : '')}
              style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%`, '--i': i }}
            />
          ))}
        </div>
      </Container>

      <Link href="#tm-leadership" className="tm-scroll" aria-label="Scroll to the leadership team">
        <span>Scroll</span>
        <span className="tm-scroll-line" aria-hidden="true" />
      </Link>
    </section>
  );
}
