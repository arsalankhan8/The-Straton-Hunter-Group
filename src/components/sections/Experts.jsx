import { useRef, useState } from 'react';
import { experts, links, team } from '../../data/content';
import { cn } from '../../lib/cn';
import { ArrowLink, Container, Heading, Icon, Label, Reveal, Section, SectionHeader, Text } from '../ui';

/**
 * Partner cards. Portraits are small ringed circular sources (118px), so they
 * render as a circular avatar (scaled 1.08 to tuck the baked-in ring under the
 * mask) rather than a full-bleed photo.
 */
export function Experts() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // Offset of slide i from the first slide = the scrollLeft that snaps to it.
  const slideOffset = (track, i) => track.children[i].offsetLeft - track.children[0].offsetLeft;

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    let nearest = 0;
    for (let i = 1; i < track.children.length; i++) {
      if (Math.abs(slideOffset(track, i) - track.scrollLeft) < Math.abs(slideOffset(track, nearest) - track.scrollLeft)) nearest = i;
    }
    // Last slide can't reach its snap point when the track is scrolled to the end.
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) nearest = track.children.length - 1;
    setActive(nearest);
  };

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.max(0, Math.min(i, track.children.length - 1));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slideOffset(track, index), behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <Section id="experts" tone="paper" aria-labelledby="experts-title">
      <Container>
        <SectionHeader
          id="experts-title"
          eyebrow="Our People"
          title="Meet the Experts Behind the Growth"
          aside="Discover the people, experience, and leadership driving business growth and building lasting partnerships."
        />

        {/* Mobile: native swipe slider (scroll-snap) with arrows + dots. md+: 3-column grid. */}
        <ul
          ref={trackRef}
          id="experts-track"
          onScroll={onScroll}
          aria-label="Partners"
          className="relative -mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-[clamp(1rem,0.5rem_+_1.5vw,2rem)] md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {experts.map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              order={i}
              tabIndex={0}
              aria-label={`${i + 1} of ${experts.length}: ${p.name}`}
              /* Front face and hover panel share one grid cell, so the card is always as tall as the taller of the two
                 (long bios never get clipped). The panel is revealed with clip-path, not a transform, so it can never paint outside the card. */
              className="group/expert shape-leaf-sm grid w-[84%] flex-none snap-start overflow-hidden bg-white outline-offset-4 sm:w-[60%] md:w-auto"
            >
              <div className="flex flex-col p-[clamp(1.5rem,1rem_+_1.5vw,2.5rem)] [grid-area:1/1]">
              <div className="flex items-center gap-4">
                <figure className="size-22 flex-none overflow-hidden rounded-full bg-mist ring-1 ring-line md:size-24">
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="size-full scale-108 object-cover transition-transform duration-700 ease-out-expo desk:group-hover/expert:scale-114"
                  />
                </figure>
                <span aria-hidden="true" className="ml-auto self-start font-display text-sm tracking-[0.06em] text-ink-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <Label tone="greenDark" as="p" className="mt-7 mb-1.5">
                {p.role}
              </Label>
              <Heading as="h3" size="h4">
                {p.name}
              </Heading>
              {/* Touch: bio always visible. Desktop: visually hidden here (still read by screen readers) and revealed by the overlay. */}
              <Text size="sm" className="mt-3 text-ink-2 desk:sr-only">
                {p.bio}
              </Text>
              <p aria-hidden="true" className="mt-auto hidden items-center gap-2 pt-6 text-sm font-semibold text-navy-800 desk:flex">
                Hover for details
                <Icon name="right" />
              </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none hidden flex-col justify-end bg-navy-800 p-[clamp(1.5rem,1rem_+_1.5vw,2.5rem)] text-white [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-600 ease-out-expo [grid-area:1/1] desk:flex desk:group-hover/expert:[clip-path:inset(0)] desk:group-focus-visible/expert:[clip-path:inset(0)]"
              >
                <Label tone="lime" as="p" className="mb-1.5">
                  {p.role}
                </Label>
                <Heading as="p" size="h4" className="text-white">
                  {p.name}
                </Heading>
                <Text size="sm" className="mt-3.5 text-white/80">
                  {p.bio}
                </Text>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            {experts.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${p.name}`}
                aria-current={i === active || undefined}
                className={cn('h-1.5 rounded-full transition-all duration-500 ease-out-expo', i === active ? 'w-7 bg-navy-800' : 'w-1.5 bg-line-strong')}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {[
              { dir: -1, label: 'Previous partner', disabled: active === 0 },
              { dir: 1, label: 'Next partner', disabled: active === experts.length - 1 },
            ].map((b) => (
              <button
                key={b.dir}
                type="button"
                onClick={() => goTo(active + b.dir)}
                disabled={b.disabled}
                aria-label={b.label}
                aria-controls="experts-track"
                className="grid size-12 place-items-center rounded-full border border-line-strong bg-white text-navy-800 transition-colors duration-300 active:bg-navy-800 active:text-white disabled:opacity-35"
              >
                <Icon name="right" className={b.dir < 0 ? 'rotate-180' : undefined} />
              </button>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 grid items-center gap-4 border-y border-line-strong py-6 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <ul aria-label="More of the StratonHunter team" className="flex">
            {team.faces.map((f) => (
              <li
                key={f.name}
                className="relative -ml-3 size-13 overflow-hidden rounded-full border-3 border-paper bg-mist transition-transform duration-300 ease-brand first:ml-0 hover:z-10 hover:-translate-y-1"
              >
                <img src={f.image} alt={f.name} loading="lazy" className="size-full object-cover" />
              </li>
            ))}
          </ul>
          <Text size="sm" className="max-w-[70ch]">
            {team.text}
          </Text>
          <ArrowLink href={links.team}>Meet the full team</ArrowLink>
        </Reveal>
      </Container>
    </Section>
  );
}
