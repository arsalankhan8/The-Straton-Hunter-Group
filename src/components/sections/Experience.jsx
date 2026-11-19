import { experience, leaders, links } from '../../data/content';
import { Button, Container, Eyebrow, Heading, Reveal, Section, Text } from '../ui';

export function Experience() {
  return (
    <Section id="experience" aria-labelledby="experience-title">
      <Container className="grid items-center gap-20 lg:grid-cols-2 lg:gap-grid">
        {/* Image + floating quote */}
        <Reveal as="figure" className="relative lg:mb-16">
          <img
            src={experience.image}
            alt="StratonHunter advisors working with a client leadership team in a boardroom"
            loading="lazy"
            className="shape-leaf aspect-[4/3.4] w-full object-cover object-[55%_center] md:aspect-4/3 lg:aspect-4/5"
          />
          <blockquote className="shape-leaf-sm relative mx-4 -mt-12 bg-white p-6 shadow-card md:absolute md:right-6 md:-bottom-16 md:mx-0 md:mt-0 md:w-[min(400px,88%)] md:p-8 lg:right-[clamp(-3rem,-2vw,-1rem)]">
            <p className="font-accent text-lead text-navy-800 italic">{experience.quote}</p>
            <footer className="mt-6 flex items-center gap-3 border-t border-line pt-6 text-sm">
              <img src={experience.quoteAuthor.image} alt="" width="44" height="44" className="size-11 rounded-full" />
              <span>
                <strong className="block text-navy-800">{experience.quoteAuthor.name}</strong>
                {experience.quoteAuthor.role}
              </span>
            </footer>
          </blockquote>
        </Reveal>

        {/* Content (first on mobile) */}
        <div className="-order-1 grid justify-items-start gap-6 lg:order-none">
          <Reveal>
            <Eyebrow className="mb-0">Backed by Experience</Eyebrow>
          </Reveal>
          <Reveal order={1}>
            <Heading id="experience-title" className="mb-2 max-w-[17ch]">
              Backed by Experience. <span className="text-ink-3">Focused on Your Outcome.</span>
            </Heading>
          </Reveal>
          <Reveal order={2}>
            <Text size="lead">What sets The StratonHunter Group apart isn&apos;t just what we know — it&apos;s what we&apos;ve done.</Text>
          </Reveal>
          <Reveal order={3}>
            <Text className="max-w-[56ch]">
              Our team brings together over a century of combined experience across franchise operations, food &amp; beverage manufacturing, brand
              development, capital markets, and enterprise value creation. We&apos;ve built systems, led turnarounds, launched brands, closed deals,
              and sat in the seat you&apos;re in. We don&apos;t just advise. We work alongside you.
            </Text>
          </Reveal>

          <Reveal as="ul" order={4} aria-label="Leadership" className="my-4 w-full">
            {leaders.map((l) => (
              <li
                key={l.name}
                className="grid grid-cols-[52px_1fr] items-start gap-4 border-t border-line py-5 last:border-b md:grid-cols-[64px_1fr] md:items-center md:gap-6"
              >
                <img src={l.image} alt={l.name} width="64" height="64" loading="lazy" className="size-13 rounded-full object-cover grayscale-15 md:size-16" />
                <div>
                  <p className="font-display text-h6 font-semibold text-navy-800">
                    {l.name}
                    <span className="mt-0.5 block font-body text-sm font-medium tracking-normal text-green-700 md:mt-0 md:ml-2 md:inline">{l.role}</span>
                  </p>
                  <Text size="sm" className="mt-0.5">
                    {l.note}
                  </Text>
                </div>
              </li>
            ))}
          </Reveal>

          <Reveal order={5}>
            <Button href={links.team} variant="outline" arrow>
              Get to Know Our Team
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
