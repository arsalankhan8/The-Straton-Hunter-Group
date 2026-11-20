import { useState } from 'react';
import { featuredInsights, formatDate, links, moreInsights } from '../../data/content';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';
import { snapTrackClass, useSnapSlider } from '../../hooks/useSnapSlider';
import { cn } from '../../lib/cn';
import { Button, Container, Heading, Icon, Label, Link, Reveal, Section, SectionHeader, SliderControls } from '../ui';

export function Insights() {
  return (
    <Section id="insights" aria-labelledby="insights-title">
      <Container>
        <SectionHeader
          id="insights-title"
          eyebrow="Insights & Thought Leadership"
          title="Research on franchise performance, AI, and M&A trends."
          action={
            <Button href={links.insights} variant="dark" arrow>
              View All Insights
            </Button>
          }
        />
        <AccordionCards />
        <InsightList />
      </Container>
    </Section>
  );
}

/**
 * md+: horizontal accordion — hovering/focusing a card expands it.
 * Mobile: swipe slider (native scroll-snap) with arrows + dots, every card expanded.
 */
function AccordionCards() {
  const wide = useMediaQuery(MQ.md);
  const [openIndex, setOpenIndex] = useState(0);
  const { trackRef, active, onScroll, goTo } = useSnapSlider();

  return (
    <>
      <div
        ref={trackRef}
        id="insights-track"
        onScroll={onScroll}
        aria-label="Featured insights"
        className={cn(snapTrackClass, 'md:mx-0 md:h-[clamp(440px,30rem_+_4vw,560px)] md:snap-none md:gap-3 md:overflow-visible md:px-0 md:pb-0')}
      >
        {featuredInsights.map((post, i) => {
          const open = !wide || i === openIndex;
          return (
            <article
              key={post.href}
              onMouseEnter={() => wide && setOpenIndex(i)}
              onFocus={() => setOpenIndex(i)}
              onClick={(e) => {
                if (wide && i !== openIndex) {
                  e.preventDefault();
                  setOpenIndex(i);
                }
              }}
              className={cn(
                'surface-dark group/card shape-leaf-sm relative min-h-105 w-[84%] min-w-0 flex-none snap-start overflow-hidden bg-navy-800 sm:w-[60%] md:min-h-0 md:w-auto md:flex-1 md:basis-0',
                'md:transition-[flex-grow] md:duration-800 md:ease-out-expo',
                open ? 'md:grow-[4.2]' : 'cursor-pointer',
              )}
            >
              <img
                src={post.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-1200 ease-out-expo group-hover/card:scale-103"
              />
              <div aria-hidden="true" className={cn('absolute inset-0 transition-[background] duration-600', open ? 'scrim-card' : 'scrim-card-muted')} />

              {/* Collapsed “+” affordance */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-7 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full border border-white/50 text-h5 font-light text-white transition-colors duration-300 group-hover/card:bg-white group-hover/card:text-navy-900',
                  !open && 'md:grid',
                )}
              >
                +
              </span>

              <div
                className={cn(
                  'absolute bottom-0 left-0 grid w-full gap-3.5 p-card text-white md:w-[max(100%,min(36rem,62vw))]',
                  'transition-[opacity,translate] duration-500 ease-brand',
                  open ? 'translate-y-0 opacity-100 delay-250' : 'pointer-events-none translate-y-2.5 opacity-0',
                )}
              >
                <p className="flex flex-wrap items-center gap-3.5 text-sm text-white/70">
                  <Label tone="lime">{post.category}</Label>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <Heading as="h3" size="h4" tone="light" className="max-w-[26ch]">
                  {/* Stretched link: the whole card is clickable */}
                  <Link href={post.href} className="after:absolute after:inset-0 after:z-10 after:content-['']">
                    {post.title}
                  </Link>
                </Heading>
                <p className="hidden max-w-[52ch] text-body text-white/80 md:block">{post.excerpt}</p>
                <span aria-hidden="true" className="inline-flex items-center gap-2.5 text-sm font-semibold text-white">
                  Read Insight
                  <Icon
                    name="arrow"
                    className="transition-transform duration-350 ease-out-expo group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                  />
                </span>
              </div>
            </article>
          );
        })}
      </div>
      <SliderControls labels={featuredInsights.map((p) => p.title)} active={active} goTo={goTo} controls="insights-track" noun="insight" />
    </>
  );
}

function InsightList() {
  return (
    <Reveal as="ul" aria-label="More recent insights" className="mt-10 border-t border-line">
      {moreInsights.map((post) => (
        <li
          key={post.title}
          className="group/row relative grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-line md:grid-cols-[160px_1fr_auto] md:gap-6"
        >
          <time dateTime={post.date} className="pt-4.5 text-sm text-ink-3 md:py-5.5">
            {formatDate(post.date, 'short')}
          </time>
          <Link
            href={post.href}
            className="col-start-1 pt-1 pb-4.5 font-display text-h6 text-navy-800 transition-colors group-hover/row:text-green-700 before:absolute before:inset-0 before:content-[''] md:col-start-2 md:py-5.5"
          >
            {post.title}
          </Link>
          <span
            aria-hidden="true"
            className="col-start-2 row-span-2 row-start-1 pr-1 text-green-600 transition-transform duration-350 ease-out-expo group-hover/row:translate-x-1.5 md:col-start-3 md:row-span-1"
          >
            →
          </span>
        </li>
      ))}
    </Reveal>
  );
}
