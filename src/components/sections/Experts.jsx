import { experts, links, team } from '../../data/content';
import { cn } from '../../lib/cn';
import { ArrowLink, Container, Heading, Label, Reveal, Section, SectionHeader, Text } from '../ui';

/**
 * Cards show name/role over the photo and reveal the bio on hover/focus
 * (`desk:` = hover-capable pointer at lg+). Touch & small screens get a
 * static card with the bio always visible.
 */
export function Experts() {
  return (
    <Section id="experts" tone="paper" aria-labelledby="experts-title">
      <Container>
        <SectionHeader
          id="experts-title"
          eyebrow="Our People"
          title="Meet the Experts Behind the Growth"
          aside="Discover the people, experience, and leadership driving business growth and building lasting partnerships."
        />

        <ul className="grid gap-[clamp(1rem,0.5rem_+_1.5vw,2rem)] md:grid-cols-2 lg:grid-cols-3">
          {experts.map((p, i) => {
            const last = i === experts.length - 1;
            return (
              <Reveal
                as="li"
                key={p.name}
                order={i}
                tabIndex={0}
                className={cn(
                  'group/expert shape-leaf-sm relative overflow-hidden bg-white outline-offset-4 desk:bg-navy-800',
                  last && 'md:max-lg:col-span-2 md:max-lg:grid md:max-lg:grid-cols-2',
                )}
              >
                <figure className={cn('aspect-square overflow-hidden md:aspect-4/5', last && 'md:max-lg:aspect-auto md:max-lg:h-full')}>
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="size-full object-cover object-[center_15%] saturate-90 transition duration-1000 ease-out-expo desk:group-hover/expert:scale-104 desk:group-hover/expert:saturate-100 desk:group-focus-visible/expert:scale-104"
                  />
                </figure>
                <div
                  className={cn(
                    'px-6 pt-6 pb-8',
                    'desk:scrim-portrait desk:absolute desk:inset-x-0 desk:bottom-0 desk:p-8 desk:pt-20 desk:text-white',
                    last && 'md:max-lg:self-center',
                  )}
                >
                  <Label tone="greenDark" as="p" className="mb-1.5 desk:text-lime-400">
                    {p.role}
                  </Label>
                  <Heading as="h3" size="h4" className="desk:text-white">
                    {p.name}
                  </Heading>
                  <Text
                    size="sm"
                    className={cn(
                      'mt-3 text-ink-2',
                      'desk:mt-0 desk:max-h-0 desk:overflow-hidden desk:text-white/80 desk:opacity-0',
                      'desk:transition-[max-height,opacity,margin] desk:duration-600 desk:ease-out-expo',
                      'desk:group-hover/expert:mt-3.5 desk:group-hover/expert:max-h-50 desk:group-hover/expert:opacity-100',
                      'desk:group-focus-within/expert:mt-3.5 desk:group-focus-within/expert:max-h-50 desk:group-focus-within/expert:opacity-100',
                    )}
                  >
                    {p.bio}
                  </Text>
                </div>
              </Reveal>
            );
          })}
        </ul>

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
