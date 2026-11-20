import { ma, maClosing } from '../../data/ma';
import { Container, Icon, Link } from '../ui';
import { useInView, useScrollProgress } from './useMaMotion';

// Transaction lines arrive from the edges and converge on one architectural form.
const FORM = { x: 860, y: 230, s: 240 };
const corners = [
  [FORM.x, FORM.y],
  [FORM.x + FORM.s, FORM.y],
  [FORM.x + FORM.s, FORM.y + FORM.s],
  [FORM.x, FORM.y + FORM.s],
];
const ORIGINS = [
  [0, 120], [0, 400], [0, 640], [260, 0], [560, 0], [760, 0], [1200, 60],
  [1200, 360], [1200, 640], [300, 700], [620, 700], [980, 700],
];
const LINES = ORIGINS.map(([x, y], i) => {
  const [cx, cy] = corners[i % 4];
  const mx = (x + cx) / 2;
  return { d: `M${x} ${y} C ${mx} ${y}, ${mx} ${cy}, ${cx} ${cy}`, k: i };
});

export function MaClosing() {
  const ref = useScrollProgress({ mode: 'view' });
  const [copyRef, inView] = useInView({ threshold: 0.3 });
  const { x, y, s } = FORM;
  return (
    <section ref={ref} id="ma-contact" className="ma-closing surface-dark" aria-labelledby="ma-closing-title">
      <svg className="ma-closing-art" viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {LINES.map((l) => (
          <path key={l.k} d={l.d} className="ma-converge" pathLength="1" style={{ '--k': l.k }} />
        ))}
        <path
          className="ma-closing-form"
          d={`M${x} ${y}H${x + s}V${y + s}H${x}Z M${x} ${y}L${x + s} ${y + s}M${x + s} ${y}L${x} ${y + s}M${x + s / 2} ${y}V${y + s}M${x} ${y + s / 2}H${x + s}`}
          pathLength="1"
        />
        {corners.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="5" className="ma-closing-node" />
        ))}
        <circle cx={x + s / 2} cy={y + s / 2} r="16" className="ma-closing-core" />
      </svg>

      <Container className="ma-closing-shell">
        <div className="ma-closing-meta">
          <span>06 · Confidential conversation</span>
          <span>Listen. Learn. Communicate.</span>
        </div>

        <div ref={copyRef} className={'ma-closing-copy' + (inView ? ' is-in' : '')}>
          {/* Same section-heading size as chapters 02–05 (.ma-h2), with the site's pale italic accent. */}
          <h2 id="ma-closing-title" className="ma-h2">
            {maClosing.title.map((line, i) => (
              <span key={line} className="ma-mask-line" style={{ '--i': i }}>
                <span className={i === 1 ? 'hero-title-accent' : undefined}>{line}</span>
              </span>
            ))}
          </h2>
          <div className="ma-closing-body">
            {maClosing.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="ma-closing-actions">
            <Link href={ma.booking} className="ma-cta">
              <svg className="ma-cta-trace" aria-hidden="true">
                <rect x="1" y="1" pathLength="1" />
              </svg>
              <span className="ma-cta-label">{maClosing.cta}</span>
              <span className="ma-cta-icon" aria-hidden="true">
                <Icon name="arrow" />
              </span>
            </Link>
            <Link href={ma.inquiry} className="ma-closing-secondary">
              Or send an inquiry
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
