import { useEffect, useState } from 'react';
import { pillars } from '../../data/content';
import { cn } from '../../lib/cn';
import { Label } from '../ui';

/** Illustrative values only — clearly labelled as an example in the UI. */
const SAMPLE = [82, 68, 74, 61];

/**
 * A compact, illustrative System Readiness Score readout: a dial for the
 * overall score and a bar per pillar. Animates in once mounted.
 */
export function ScoreSample({ className }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(id);
  }, []);

  const overall = Math.round(SAMPLE.reduce((a, b) => a + b, 0) / SAMPLE.length);

  return (
    <figure
      aria-label={`Illustrative System Readiness Score of ${overall} out of 100`}
      className={cn('shape-leaf-sm bg-white p-5 text-ink-2 shadow-card md:p-6', className)}
    >
      <figcaption className="mb-4 flex items-center justify-between gap-3">
        <span className="font-display text-sm font-semibold text-navy-800">System Readiness Score™</span>
        <Label className="normal-case tracking-normal">Illustrative</Label>
      </figcaption>

      <div className="flex items-center gap-5">
        {/* Dial */}
        <div className="relative size-22 flex-none">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="42" pathLength="100" className="fill-none stroke-mist" strokeWidth="9" />
            <circle
              cx="50"
              cy="50"
              r="42"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={ready ? 100 - overall : 100}
              strokeLinecap="round"
              className="fill-none stroke-leaf-500 transition-[stroke-dashoffset] duration-1200 ease-out-expo"
              strokeWidth="9"
            />
          </svg>
          <span className="absolute inset-0 grid place-content-center text-center">
            <span className="font-display text-h4 leading-none text-navy-800">{overall}</span>
            <span className="text-label text-ink-3">/100</span>
          </span>
        </div>

        {/* Pillar bars */}
        <ul className="grid min-w-0 flex-1 gap-2.5">
          {pillars.map((p, i) => (
            <li key={p} className="min-w-0">
              <div className="mb-1 flex justify-between gap-2 text-xs leading-none">
                <span className="min-w-0 truncate">{p}</span>
                <span className="font-semibold text-navy-800">{SAMPLE[i]}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-mist">
                <div
                  className={cn('h-full rounded-full transition-[width] duration-1200 ease-out-expo', i === 3 ? 'bg-signal-600' : 'bg-navy-800')}
                  style={{ width: ready ? `${SAMPLE[i]}%` : '0%', transitionDelay: `${0.15 * i}s` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
