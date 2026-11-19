import { Cta } from '../components/sections/Cta';
import { Container, Link } from '../components/ui';
import { formatDate } from '../data/content';
import { insights, insightsPage } from '../data/insights';
import '../styles/insights.css';

const monthOf = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

/** Groups posts (already newest first) into month sections. */
function byMonth(posts) {
  const groups = [];
  for (const post of posts) {
    const label = monthOf(post.date);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.posts.push(post);
    else groups.push({ label, posts: [post] });
  }
  return groups;
}

function ReadMore() {
  return (
    <span className="in-read">
      Read insight
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M1 8h13M9 3l5 5-5 5" />
      </svg>
    </span>
  );
}

function InsightCard({ post, index }) {
  return (
    <li className="in-card" style={{ '--i': index % 3 }}>
      <Link href={post.href} className="in-card-link">
        <span className="in-card-media">
          <img src={post.image} alt="" loading="lazy" decoding="async" width="768" height="432" />
        </span>
        <time className="in-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        <h3 className="in-card-title">{post.title}</h3>
        <p className="in-card-excerpt">{post.excerpt}</p>
        <ReadMore />
      </Link>
    </li>
  );
}

export function InsightsPage() {
  const [featured, ...rest] = insights;
  const groups = byMonth(rest);

  return (
    <div className="in-page">
      <title>Insights | The StratonHunter Group</title>
      <meta name="description" content={insightsPage.intro} />

      <section className="in-hero surface-dark" aria-labelledby="in-title">
        <div className="in-hero-grid" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ '--n': i }} />
          ))}
        </div>
        <Container className="in-hero-shell">
          <div className="in-hero-copy">
            <p className="in-eyebrow">The StratonHunter Group</p>
            <h1 id="in-title" className="in-title">
              <span className="in-mask">
                <span>{insightsPage.title}.</span>
              </span>
            </h1>
            <p className="in-intro">{insightsPage.intro}</p>
            <p className="in-meta">
              <strong>{insights.length}</strong> articles · Latest {formatDate(featured.date)}
            </p>
          </div>

          <article className="in-featured" aria-labelledby="in-featured-title">
            <Link href={featured.href} className="in-featured-link">
              <span className="in-featured-media">
                <img src={featured.image} alt="" width="768" height="402" fetchPriority="high" />
                <span className="in-featured-tag">Latest insight</span>
              </span>
              <span className="in-featured-body">
                <time className="in-date" dateTime={featured.date}>
                  {formatDate(featured.date)}
                </time>
                <h2 id="in-featured-title" className="in-featured-title">
                  {featured.title}
                </h2>
                <p className="in-featured-excerpt">{featured.excerpt}</p>
                <ReadMore />
              </span>
            </Link>
          </article>
        </Container>
      </section>

      <section className="in-archive" aria-label="All insights">
        <Container>
          {groups.map((g) => (
            <div key={g.label} className="in-month">
              <div className="in-month-label">
                <h2>{g.label}</h2>
                <span>
                  {g.posts.length} {g.posts.length === 1 ? 'article' : 'articles'}
                </span>
              </div>
              <ul className="in-grid">
                {g.posts.map((post, i) => (
                  <InsightCard key={post.slug} post={post} index={i} />
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <Cta />
    </div>
  );
}
