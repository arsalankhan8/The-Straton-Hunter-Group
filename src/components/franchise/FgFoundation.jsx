import { fgFoundation } from '../../data/franchiseGrowth';
import { Container, Eyebrow, Heading, Label, Reveal, Section, Text } from '../ui';

export function FgFoundation() {
  const { title, intro, brands, body, pillars } = fgFoundation;
  return (
    <Section aria-labelledby="fg-foundation-title">
      <Container>
        <div className="mb-block grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Our Foundation</Eyebrow>
            </Reveal>
            <Reveal order={1}>
              <Heading id="fg-foundation-title" className="max-w-[18ch]">
                {title}
              </Heading>
            </Reveal>
          </div>

          <Reveal order={2} className="grid content-end gap-6">
            <Text size="lead">{intro}</Text>
            <ul aria-label="Brands we've worked alongside" className="flex flex-wrap gap-x-3 gap-y-1 font-display text-h5 text-navy-800">
              {brands.map((b, i) => (
                <li key={b}>
                  {b}
                  {i < brands.length - 1 && (
                    <span aria-hidden="true" className="pl-3 text-green-600">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Text>{body}</Text>
          </Reveal>
        </div>

        <ul className="shape-leaf grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} order={i} className="group/pillar relative grid content-start gap-4 bg-white p-card">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-green-600 transition-transform duration-600 ease-out-expo group-hover/pillar:scale-x-100"
              />
              <Label tone="green">{String(i + 1).padStart(2, '0')}</Label>
              <Heading as="h3" size="h5" className="mt-6">
                {p.title}
              </Heading>
              <Text size="sm">{p.body}</Text>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
