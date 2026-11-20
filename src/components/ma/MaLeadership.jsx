import { maLeadership } from '../../data/ma';
import { Container } from '../ui';
import { useInView } from './useMaMotion';

export function MaLeadership() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [profileRef, profileIn] = useInView({ threshold: 0.25 });
  const { leader } = maLeadership;
  const [first, last] = leader.name.split(' ');

  return (
    <section id="ma-leadership" className="ma-leadership surface-dark" aria-labelledby="ma-leadership-title">
      <div className="ma-leadership-columns" aria-hidden="true" />
      <Container>
        <div ref={ref} className={'ma-chapter-head ma-leadership-head' + (inView ? ' is-in' : '')}>
          <span className="ma-chapter-num" aria-hidden="true">
            05
          </span>
          <div>
            <p className="ma-kicker">{maLeadership.kicker}</p>
            <h2 id="ma-leadership-title" className="ma-h2">
              {maLeadership.title.map((line, i) => (
                <span key={line} className="ma-mask-line" style={{ '--i': i }}>
                  <span>{line}</span>
                </span>
              ))}
            </h2>
          </div>
          <div className="ma-leadership-intro">
            <p className="ma-statement">{maLeadership.intro}</p>
            <p>{maLeadership.body}</p>
          </div>
        </div>

        <article ref={profileRef} className={'ma-profile' + (profileIn ? ' is-in' : '')} aria-labelledby="ma-leader-name">
          <div className="ma-profile-plate">
            <div className="ma-profile-portrait">
              <img src={leader.portrait} alt={`Portrait of ${leader.name}`} width="160" height="160" loading="lazy" />
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r="96" pathLength="1" />
              </svg>
            </div>
            <p className="ma-profile-name" aria-hidden="true">
              <span>{first}</span>
              <span>{last}</span>
            </p>
            <span className="ma-profile-plate-rule" aria-hidden="true" />
            <p className="ma-profile-plate-note">M&A · Capital markets · Private equity</p>
          </div>

          <div className="ma-profile-body">
            <p className="ma-kicker">Principal</p>
            <h3 id="ma-leader-name" className="ma-profile-heading">
              {leader.name}
            </h3>
            <p className="ma-profile-role">{leader.role}</p>

            <dl className="ma-facts" aria-describedby="ma-facts-attribution">
              {leader.facts.map((f, i) => (
                <div key={f.label} style={{ '--k': i }}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p id="ma-facts-attribution" className="ma-facts-note">
              {leader.attribution}
            </p>

            <div className="ma-profile-bio">
              {leader.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
