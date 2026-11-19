import { useCallback, useState } from 'react';
import { team, teamPage } from '../../data/team';
import { Container } from '../ui';
import { useInView } from '../ma/useMaMotion';
import { BiographyModal } from './BiographyModal';
import { Portrait } from './Portrait';

const pad = (n) => String(n).padStart(2, '0');
export const readButtonId = (id) => `tm-read-${id}`;

/** Subtle portrait parallax, desktop pointers only. Writes CSS variables; no re-render. */
function onPointerMove(e) {
  if (e.pointerType !== 'mouse') return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
}
function onPointerLeave(e) {
  e.currentTarget.style.setProperty('--mx', 0);
  e.currentTarget.style.setProperty('--my', 0);
}

function TeamProfile({ member, index, featured, selected, onOpen, revealIndex }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <li
      ref={ref}
      className={'tm-profile' + (featured ? ' is-featured' : '') + (inView ? ' is-in' : '') + (selected ? ' is-selected' : '')}
      style={{ '--r': revealIndex }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="tm-profile-media">
        <Portrait member={member} className={featured ? 'is-lg' : 'is-md'} />
        <svg className="tm-profile-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48.5" pathLength="1" />
        </svg>
        <span className="tm-profile-num" aria-hidden="true">
          {pad(index + 1)}
        </span>
      </div>
      <div className="tm-profile-body">
        <p className="tm-profile-title">{member.title}</p>
        <h3 className="tm-profile-name">
          <span className="tm-mask">
            <span>{member.name}</span>
          </span>
        </h3>
        <p className="tm-profile-excerpt">{member.excerpt}</p>
        <button
          id={readButtonId(member.id)}
          type="button"
          className="tm-read"
          aria-haspopup="dialog"
          onClick={() => onOpen(index)}
        >
          <span>Read profile</span>
          <span className="sr-only">: {member.name}</span>
          <span className="tm-read-line" aria-hidden="true" />
          <svg className="tm-read-arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 8h13M9 3l5 5-5 5" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export function TeamDirectory() {
  const [active, setActive] = useState(null);
  const [headRef, headIn] = useInView({ threshold: 0.3 });
  const partners = team.filter((m) => m.featured);
  const others = team.filter((m) => !m.featured);

  const open = useCallback((i) => setActive(i), []);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="tm-leadership" className="tm-directory" aria-labelledby="tm-directory-title">
      <Container>
        <p className="tm-bridge">{teamPage.hero.statement}</p>

        <div ref={headRef} className={'tm-intro' + (headIn ? ' is-in' : '')}>
          <div className="tm-intro-meta">
            <span className="tm-index">02</span>
            <span className="tm-count">
              <strong>{team.length}</strong> leadership profiles
            </span>
          </div>
          <h2 id="tm-directory-title" className="tm-intro-title">
            {teamPage.intro.title.map((line, i) => (
              <span key={line} className="tm-mask" style={{ '--i': i }}>
                <span>{line}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="tm-group">
          <p className="tm-group-label">
            <span>Partners</span>
            <span aria-hidden="true">{pad(1)}–{pad(partners.length)}</span>
          </p>
          <ul className="tm-grid tm-grid-partners">
            {partners.map((m, i) => (
              <TeamProfile key={m.id} member={m} index={i} featured selected={active === i} onOpen={open} revealIndex={i % 2} />
            ))}
          </ul>
        </div>

        <div className="tm-group">
          <p className="tm-group-label">
            <span>Leadership team</span>
            <span aria-hidden="true">
              {pad(partners.length + 1)}–{pad(team.length)}
            </span>
          </p>
          <ul className="tm-grid tm-grid-team">
            {others.map((m, k) => {
              const i = partners.length + k;
              return <TeamProfile key={m.id} member={m} index={i} selected={active === i} onOpen={open} revealIndex={k % 3} />;
            })}
          </ul>
        </div>
      </Container>

      <BiographyModal members={team} index={active} onNavigate={setActive} onClose={close} />
    </section>
  );
}
