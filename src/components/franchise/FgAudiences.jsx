import { useId, useState } from 'react';
import { fgAudiences } from '../../data/franchiseGrowth';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';
import { ArrowLink, Container, Icon, Link, Reveal, Section, SectionHeader } from '../ui';

const pad = (n) => String(n).padStart(2, '0');

/** Splits the copy into a pull-quote opening line and the supporting paragraph. */
function splitBody(body) {
  const i = body.indexOf('. ');
  return i < 0 ? [body, ''] : [body.slice(0, i + 1), body.slice(i + 2)];
}

/** Dark, editorial detail panel shown beside the index on desktop. */
function AudiencePanel({ item, index, total, id }) {
  const [lead, rest] = splitBody(item.body);
  return (
    <div
      id={id}
      aria-live="polite"
      className="shape-leaf-sm relative isolate flex min-h-[34rem] flex-col overflow-hidden bg-navy-900 p-[clamp(2rem,1rem+2.5vw,3.5rem)] text-[#b9c5d6]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-10 -z-10 font-display text-[13rem] font-semibold leading-none tracking-[-0.06em] text-white/[0.04] select-none"
      >
        {pad(index + 1)}
      </span>

      <div key={index} className="aud-swap grid content-start gap-6">
        <div className="flex items-center gap-3 text-xs text-lime-400">
          <span className="font-accent text-2xl italic leading-none text-lime-400">{item.stage}</span>
          <span className="h-px w-8 bg-lime-400/50" />
          <span className="text-[#93a3ba]">{item.who}</span>
        </div>

        <h3 className="max-w-[18ch] font-display text-[clamp(1.75rem,1.2rem+1.4vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
          {item.title}
        </h3>

        <p className="max-w-[34ch] border-l-2 border-lime-400 pl-5 font-accent text-xl leading-snug text-white/90 italic">
          {lead}
        </p>

        {rest && <p className="max-w-[58ch] text-[0.95rem] leading-relaxed">{rest}</p>}

        <Link
          href={item.cta.href}
          className="group/cta mt-2 inline-flex items-center gap-3.5 justify-self-start text-sm font-semibold text-white"
        >
          {item.cta.label}
          <span className="grid size-10 place-items-center rounded-full border border-white/25 transition-colors duration-300 ease-brand group-hover/cta:border-lime-400 group-hover/cta:bg-lime-400 group-hover/cta:text-navy-900">
            <Icon name="arrow" className="transition-transform duration-350 ease-out-expo group-hover/cta:rotate-45" />
          </span>
        </Link>
      </div>

      {/* Lifecycle progress: where this audience sits on the franchise journey */}
      <ol aria-hidden="true" className="mt-auto grid grid-cols-4 gap-2 pt-10 text-[0.7rem]">
        {fgAudiences.items.map((a, i) => (
          <li key={a.stage} className="grid gap-2">
            <span
              className={cn(
                'h-[3px] transition-colors duration-500 ease-brand',
                i <= index ? 'bg-lime-400' : 'bg-white/12',
              )}
            />
            <span className={cn('transition-colors duration-500', i === index ? 'text-white' : 'text-[#7f8ea5]')}>
              {pad(i + 1)} · {a.stage}
            </span>
          </li>
        ))}
      </ol>
      <span className="sr-only">
        Stage {index + 1} of {total}
      </span>
    </div>
  );
}

export function FgAudiences() {
  const [active, setActive] = useState(0);
  const isDesktop = useMediaQuery(MQ.lg);
  const id = useId();
  const panelId = id + '-panel';
  const { items } = fgAudiences;

  return (
    <Section id="who-we-serve" aria-labelledby="fg-audiences-title">
      <Container>
        <SectionHeader id="fg-audiences-title" eyebrow="Who We Partner With" title={fgAudiences.title} aside={fgAudiences.intro} />

        <div className="grid items-start gap-[clamp(2rem,1rem+3vw,4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Index: a progression from building a system to exiting it */}
          <Reveal as="ol" className="relative border-b border-line">
            {items.map((item, i) => {
              const selected = active === i;
              const [lead, rest] = splitBody(item.body);
              return (
                <li key={item.title} className="relative border-t border-line">
                  <button
                    type="button"
                    {...(isDesktop
                      ? { 'aria-pressed': selected, 'aria-controls': panelId }
                      : { 'aria-expanded': selected, 'aria-controls': `${id}-m${i}` })}
                    onClick={() => setActive(i)}
                    onFocus={() => isDesktop && setActive(i)}
                    onPointerEnter={(e) => {
                      if (isDesktop && e.pointerType === 'mouse') setActive(i);
                    }}
                    className="group/row grid w-full grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-4 py-[clamp(1.1rem,0.8rem+0.8vw,1.6rem)] text-left"
                  >
                    {/* Active marker grows along the top rule */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -top-px left-0 h-[2px] bg-green-600 transition-[width] duration-500 ease-out-expo',
                        selected ? 'w-full' : 'w-0',
                      )}
                    />
                    <span
                      className={cn(
                        'font-display text-sm tabular-nums transition-colors duration-300',
                        selected ? 'text-green-600' : 'text-ink-3',
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="grid gap-1">
                      <span
                        className={cn(
                          'font-display text-[clamp(1.2rem,1rem+0.6vw,1.55rem)] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300',
                          selected ? 'text-navy-800' : 'text-ink-3 group-hover/row:text-navy-800',
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="text-xs text-ink-3">{item.who}</span>
                    </span>
                    <span
                      className={cn(
                        'font-accent text-lg italic transition-colors duration-300',
                        selected ? 'text-green-600' : 'text-line-strong',
                      )}
                    >
                      {item.stage}
                    </span>
                  </button>

                  {/* Mobile / tablet: the detail opens in place */}
                  {!isDesktop && selected && (
                    <div id={`${id}-m${i}`} className="aud-swap grid gap-4 pb-7 pl-[calc(2.75rem+1rem)]">
                      <p className="border-l-2 border-green-600 pl-4 font-accent text-lg leading-snug text-navy-800 italic">
                        {lead}
                      </p>
                      {rest && <p className="text-[0.95rem] leading-relaxed text-ink-2">{rest}</p>}
                      <ArrowLink href={item.cta.href}>{item.cta.label}</ArrowLink>
                    </div>
                  )}
                </li>
              );
            })}
          </Reveal>

          {isDesktop && (
            <Reveal order={1} className="sticky top-[calc(var(--spacing-header)+2rem)]">
              <AudiencePanel item={items[active]} index={active} total={items.length} id={panelId} />
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
