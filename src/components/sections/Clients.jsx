import { affiliations, clients } from '../../data/content';
import { cn } from '../../lib/cn';
import { Container, Eyebrow, Heading, Icon, Link, Reveal, Section } from '../ui';

const logoImg = 'h-auto w-auto object-contain opacity-70 grayscale transition duration-400 ease-brand';

export function Clients() {
  return (
    <Section tone="paper" spacing="tight" aria-labelledby="clients-title">
      <Container>
        <div className="mb-16 max-w-205 md:mx-auto md:text-center">
          <Reveal>
            <Eyebrow className="md:justify-center">Trusted by Leading Brands</Eyebrow>
          </Reveal>
          <Reveal order={1}>
            <Heading id="clients-title" size="h3" className="font-medium">
              Trusted by the brands that defined the industry. Chosen by the brands that will define it next.
            </Heading>
          </Reveal>
        </div>

        <Reveal
          as="ul"
          aria-label="Client brands"
          className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4 lg:grid-cols-6"
        >
          {clients.map((c) => (
            <li key={c.name} className="group/logo grid h-23 place-items-center bg-white p-3.5 md:h-32 md:p-6">
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className={cn(
                  logoImg,
                  'group-hover/logo:scale-104 group-hover/logo:opacity-100 group-hover/logo:grayscale-0',
                  c.square ? 'max-h-18 max-w-18 md:max-h-26 md:max-w-26' : 'max-h-10.5 max-w-[86%] md:max-h-15 md:max-w-[min(150px,78%)]',
                )}
              />
            </li>
          ))}
          <li className="surface-dark grid place-items-center bg-navy-800 px-3">
            <Link href="#experience" className="group/more inline-flex flex-wrap items-center justify-center gap-x-2.5 text-center text-sm font-semibold text-white">
              Our experience
              <Icon name="right" className="transition-transform duration-300 ease-out-expo group-hover/more:translate-x-1" />
            </Link>
          </li>
        </Reveal>

        <Reveal className="mt-12 flex flex-col items-start gap-8 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex-none text-label uppercase tracking-[0.16em] text-ink-3">Memberships &amp; recognition</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-6 lg:justify-end lg:gap-[clamp(1.5rem,1rem_+_2.5vw,4rem)]">
            {affiliations.map((a) => (
              <li key={a.name}>
                <img src={a.image} alt={a.name} loading="lazy" className={cn(logoImg, 'h-10 max-w-30 hover:opacity-100 hover:grayscale-0 md:h-13 md:max-w-42.5')} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
