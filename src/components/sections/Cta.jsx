import { ctaBenefits, links } from '../../data/content';
import { BrandMark } from '../brand';
import { Button, Container, Eyebrow, Heading, Icon, Reveal, Section, Text } from '../ui';

export function Cta() {
  return (
    <Section id="contact" spacing="flushTop" aria-labelledby="cta-title">
      <Container className="px-0 md:px-gutter">
        <div className="surface-dark relative isolate grid items-center gap-grid overflow-hidden bg-navy-900 px-gutter py-16 text-white/75 md:shape-leaf md:p-[clamp(2.5rem,1rem_+_5vw,6rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* The logo mark, oversized and cropped off the panel edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[22rem] -right-[34rem] -z-10 w-[72rem] opacity-[0.16] [mask-image:linear-gradient(100deg,transparent_25%,#000_60%)]"
          >
            <BrandMark variant="onDark" className="w-full" />
          </div>

          <div>
            <Reveal className="mb-6">
              <Eyebrow tone="lime">Start with your System Readiness Score™</Eyebrow>
            </Reveal>
            <Reveal order={1} className="mb-6">
              <Heading id="cta-title" size="h1" tone="light">
                Ready to See What&apos;s Possible?
              </Heading>
            </Reveal>
            <Reveal order={2} className="mb-10">
              <Text size="lead" tone="inherit" className="max-w-[50ch]">
                Every system has opportunities to improve performance, accelerate growth, and increase value. The challenge is knowing where to focus.
                A discovery call is the first step toward finding out.
              </Text>
            </Reveal>
            {/* Phones: full-width stacked buttons. From 640px: side by side, sized to content. */}
            <Reveal order={3} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={links.booking} variant="lime" size="lg" arrow className="w-full sm:w-auto">
                Book a Discovery Call
              </Button>
              <Button href={links.contact} variant="ghostLight" size="lg" className="w-full sm:w-auto">
                Send an Inquiry
              </Button>
            </Reveal>
          </div>

          <Reveal
            as="ul"
            order={2}
            aria-label="What you get"
            className="border-t border-white/14 lg:border-t-0 lg:border-l lg:pl-[clamp(1.5rem,1rem_+_2vw,3rem)]"
          >
            {ctaBenefits.map((b) => (
              <li key={b.strong} className="grid grid-cols-[28px_1fr] gap-3 border-b border-white/10 py-4.5 last:border-b-0">
                <Icon name="check" className="size-7 rounded-full bg-lime-400/14 p-1.75 text-lime-400" />
                <span>
                  <strong className="text-white">{b.strong}</strong>
                  {b.rest}
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
