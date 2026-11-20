import { affiliations, clients } from '../../data/content';
import { cn } from '../../lib/cn';
import { Container, Eyebrow, Heading, Icon, Link, Reveal, Section } from '../ui';

const logoImg = 'h-auto w-auto object-contain opacity-70 grayscale transition duration-400 ease-brand';

export function Clients() {
  return (
    <Section tone="paper" spacing="tight" aria-labelledby="clients-title">
      <Container>
        <div className="mb-9 max-w-205 md:mb-16 md:mx-auto md:text-center">
          <Reveal>
            <Eyebrow className="md:justify-center">Trusted by Leading Brands</Eyebrow>
          </Reveal>
          <Reveal order={1}>
            <Heading id="clients-title" size="h3" className="font-medium">
              Trusted by the brands that defined the industry. Chosen by the brands that will define it next.
            </Heading>
          </Reveal>
        </div>

        {/* Mobile: two opposing marquee rows. Each track holds the set twice and slides by 50% for a seamless loop. */}
        <Reveal className="md:hidden" aria-label="Client brands" role="region">
          {[clients.slice(0, Math.ceil(clients.length / 2)), clients.slice(Math.ceil(clients.length / 2))].map((row, r) => (
            <div key={r} className="logo-marquee">
              <ul className={cn('logo-marquee-track', r === 0 ? 'is-reverse' : '')} style={{ '--marquee-duration': `${row.length * 3.2}s` }}>
                {[...row, ...row].map((c, i) => (
                  <li key={`${c.name}-${i}`} aria-hidden={i >= row.length || undefined} className="grid h-20 w-34 flex-none place-items-center rounded-md border border-line bg-white p-3.5">
                    <img
                      src={c.image}
                      alt={i >= row.length ? '' : c.name}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className={cn(logoImg, c.square ? 'max-h-15 max-w-15' : 'max-h-9 max-w-[86%]')}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="#experience" className="surface-dark mt-6 flex items-center justify-center gap-2.5 rounded-md bg-navy-800 px-5 py-4 text-sm font-semibold text-white">
            Our experience
            <Icon name="right" />
          </Link>
        </Reveal>

        <Reveal
          as="ul"
          aria-label="Client brands"
          className="hidden grid-cols-3 md:grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4 lg:grid-cols-6"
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

        <Reveal className="mt-10 flex flex-col items-start gap-6 border-t border-line pt-8 md:mt-12 md:gap-8 md:pt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex-none text-label uppercase tracking-[0.16em] text-ink-3">Memberships &amp; recognition</p>
          <ul className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line md:flex md:w-auto md:flex-wrap md:items-center md:gap-x-8 md:gap-y-6 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent lg:justify-end lg:gap-[clamp(1.5rem,1rem_+_2.5vw,4rem)]">
            {affiliations.map((a) => (
              <li key={a.name} className="grid h-20 place-items-center bg-paper p-3 md:block md:h-auto md:bg-transparent md:p-0">
                <img src={a.image} alt={a.name} loading="lazy" className={cn(logoImg, 'h-10 max-w-30 hover:opacity-100 hover:grayscale-0 md:h-13 md:max-w-42.5')} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
