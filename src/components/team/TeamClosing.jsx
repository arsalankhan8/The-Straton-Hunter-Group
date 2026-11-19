import { team, teamPage } from '../../data/team';
import { links } from '../../data/content';
import { Container, Icon, Link } from '../ui';
import { useInView } from '../ma/useMaMotion';
import { Portrait } from './Portrait';

export function TeamClosing() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const { closing } = teamPage;
  return (
    <section className="tm-closing surface-dark" aria-labelledby="tm-closing-title">
      <Container>
        <div ref={ref} className={'tm-closing-inner' + (inView ? ' is-in' : '')}>
          {/* The whole team, connected on one line */}
          <div className="tm-closing-row" aria-hidden="true">
            <span className="tm-closing-line" />
            {team.map((m, i) => (
              <Portrait key={m.id} member={m} decorative className="tm-closing-portrait" style={{ '--i': i }} />
            ))}
          </div>

          <span className="tm-index tm-index-dark" aria-hidden="true">
            03
          </span>
          <h2 id="tm-closing-title" className="tm-closing-title">
            {closing.title.map((line, i) => (
              <span key={line} className="tm-mask" style={{ '--i': i }}>
                <span>{line}</span>
              </span>
            ))}
          </h2>
          <div className="tm-closing-foot">
            <p>{closing.body}</p>
            <div className="tm-closing-actions">
              <Link href={teamPage.booking} className="tm-cta">
                <span>{closing.cta}</span>
                <span className="tm-cta-icon" aria-hidden="true">
                  <Icon name="arrow" />
                </span>
              </Link>
              <Link href={links.contact} className="tm-closing-secondary">
                Send an inquiry
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
