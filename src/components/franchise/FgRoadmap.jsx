import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fgRoadmap } from '../../data/franchiseGrowth';
import { cn } from '../../lib/cn';
import { Container, Eyebrow, Heading, Label, Reveal, Section, Text } from '../ui';

const { areas } = fgRoadmap;

/**
 * Three practice areas as tabs. A URL hash matching an area key
 * (e.g. /franchise-growth#enterprise-value) opens that tab.
 */
export function FgRoadmap() {
  const { hash } = useLocation();
  const [active, setActive] = useState(areas[0].key);
  const tabRefs = useRef([]);

  useEffect(() => {
    const key = hash.slice(1);
    if (areas.some((a) => a.key === key)) setActive(key);
  }, [hash]);

  const onKeyDown = (e, index) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next;
    if (step) next = (index + step + areas.length) % areas.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = areas.length - 1;
    else return;
    e.preventDefault();
    setActive(areas[next].key);
    tabRefs.current[next]?.focus();
  };

  const area = areas.find((a) => a.key === active);

  return (
    <Section id="roadmap" tone="paper" aria-labelledby="fg-roadmap-title">
      <Container>
        <div className="mb-block grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Beyond the Score</Eyebrow>
            </Reveal>
            <Reveal order={1}>
              <Heading id="fg-roadmap-title" className="max-w-[14ch]">
                {fgRoadmap.title}
              </Heading>
            </Reveal>
          </div>
          <Reveal order={2} className="grid gap-4">
            <Text>{fgRoadmap.intro[0]}</Text>
            <Text tone="heading" className="font-semibold">
              {fgRoadmap.intro[1]}
            </Text>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal>
          <div role="tablist" aria-label="Practice areas" className="grid grid-cols-3 border-b border-line-strong">
            {areas.map((a, i) => {
              const selected = a.key === active;
              return (
                <button
                  key={a.key}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={a.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${a.key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(a.key)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group/tab relative grid scroll-mt-24 gap-1 pr-3 pb-5 text-left md:flex md:items-baseline md:gap-4 md:pb-6"
                >
                  <Label tone={selected ? 'green' : 'muted'} className="transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </Label>
                  <Heading
                    as="span"
                    size="h4"
                    tone={selected ? 'dark' : 'muted'}
                    className="text-sm leading-tight tracking-normal transition-colors group-hover/tab:text-navy-800 md:text-h4"
                  >
                    {a.title}
                  </Heading>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-px h-0.5 origin-left bg-green-600 transition-transform duration-600 ease-out-expo',
                      selected ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active panel (keyed so it re-animates on change) */}
        <div
          key={area.key}
          id={`panel-${area.key}`}
          role="tabpanel"
          aria-labelledby={area.key}
          className="grid animate-intro gap-10 pt-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-grid lg:pt-14"
        >
          <div className="grid content-start gap-4">
            <Heading as="h3" size="h3">
              {area.title}
            </Heading>
            <Text size="lead" tone="default">
              {area.summary}
            </Text>
          </div>

          <ul className="shape-leaf grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            {area.items.map((item) => (
              <li key={item.title} className="grid content-start gap-3 bg-white p-card">
                <Heading as="h4" size="h6" className="font-semibold">
                  {item.title}
                </Heading>
                {item.tag && (
                  <span className="w-fit rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold leading-none text-green-700">{item.tag}</span>
                )}
                <Text size="sm">{item.body}</Text>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
