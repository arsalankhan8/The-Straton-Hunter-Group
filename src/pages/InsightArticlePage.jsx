import { useCallback, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Cta } from '../components/sections/Cta';
import { Container, Link } from '../components/ui';
import { formatDate } from '../data/content';
import { findInsight, insights } from '../data/insights';
import { useScrollFrame } from '../hooks/useScrollY';
import '../styles/insights.css';

/* Article bodies are structured blocks; inline HTML was reduced to
   <strong>, <em>, and <br> at import, so it is safe to render as-is. */
function Block({ block }) {
  switch (block.type) {
    case 'h':
      return block.level === 2 ? <h2>{block.text}</h2> : <h3>{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </List>
      );
    }
    case 'quote':
      return <blockquote dangerouslySetInnerHTML={{ __html: block.html }} />;
    case 'hr':
      return <hr />;
    default:
      return <p dangerouslySetInnerHTML={{ __html: block.html }} />;
  }
}

function ShareLinks({ title }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: nothing to do */
    }
  };
  return (
    <div className="ia-share">
      <span className="ia-aside-label">Share</span>
      <Link href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} newTab aria-label={`Share “${title}” on LinkedIn`}>
        LinkedIn
      </Link>
      <button type="button" onClick={copy} aria-live="polite">
        {copied ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  );
}

function MoreCard({ post }) {
  return (
    <li className="in-card">
      <Link href={post.href} className="in-card-link">
        <span className="in-card-media">
          <img src={post.image} alt="" loading="lazy" decoding="async" width="768" height="432" />
        </span>
        <time className="in-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        <h3 className="in-card-title">{post.title}</h3>
      </Link>
    </li>
  );
}

export function InsightArticlePage() {
  const { slug } = useParams();
  const post = findInsight(slug);
  const barRef = useRef(null);
  const bodyRef = useRef(null);

  // Reading progress across the article body.
  useScrollFrame(
    useCallback(() => {
      const bar = barRef.current;
      const body = bodyRef.current;
      if (!bar || !body) return;
      const box = body.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.4 - box.top) / Math.max(1, box.height - window.innerHeight * 0.3)));
      bar.style.transform = `scaleX(${p})`;
    }, []),
  );

  if (!post) return <Navigate to="/insights" replace />;

  const index = insights.indexOf(post);
  const newer = insights[index - 1];
  const older = insights[index + 1];
  const more = insights.filter((p) => p !== post).slice(0, 3);

  return (
    <div className="in-page ia-page">
      <title>{`${post.title} | StratonHunter Insights`}</title>
      <meta name="description" content={post.excerpt} />
      <span ref={barRef} className="ia-progress" aria-hidden="true" />

      <header className="ia-hero surface-dark">
        <div className="in-hero-grid" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ '--n': i }} />
          ))}
        </div>
        <Container className="ia-hero-shell">
          <nav className="ia-crumbs" aria-label="Breadcrumb">
            <Link href="/insights">Insights</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Article</span>
          </nav>
          <p className="ia-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
          </p>
          <h1 className="ia-title">
            <span className="in-mask">
              <span>{post.title}</span>
            </span>
          </h1>
        </Container>
      </header>

      <Container className="ia-figure-shell">
        <figure className="ia-figure">
          <img src={post.image} alt="" width="768" height="432" fetchPriority="high" />
        </figure>
      </Container>

      <Container className="ia-layout">
        <aside className="ia-aside">
          <div>
            <span className="ia-aside-label">Published</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
          <div>
            <span className="ia-aside-label">Reading time</span>
            <span>{post.readingMinutes} min</span>
          </div>
          <ShareLinks title={post.title} />
        </aside>

        <article ref={bodyRef} className="ia-body">
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </article>
      </Container>

      <Container>
        <nav className="ia-pager" aria-label="More articles">
          {older ? (
            <Link href={older.href} className="ia-pager-link is-prev">
              <span className="ia-aside-label">← Previous article</span>
              <span>{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={newer.href} className="ia-pager-link is-next">
              <span className="ia-aside-label">Next article →</span>
              <span>{newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </Container>

      <section className="ia-more" aria-labelledby="ia-more-title">
        <Container>
          <div className="ia-more-head">
            <h2 id="ia-more-title">More insights</h2>
            <Link href="/insights" className="in-read">
              All insights
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M1 8h13M9 3l5 5-5 5" />
              </svg>
            </Link>
          </div>
          <ul className="in-grid ia-more-grid">
            {more.map((p) => (
              <MoreCard key={p.slug} post={p} />
            ))}
          </ul>
        </Container>
      </section>

      <Cta />
    </div>
  );
}
