import { useId } from 'react';
import { cn } from '../../lib/cn';
import { MARK } from './shapes';

const variants = {
  /** Full-colour logo mark. */
  color: { green: 'fill-leaf-500', red: 'fill-signal-600', navy: 'fill-mark-navy' },
  /** Single-colour, inherits `text-*` (use with opacity for backgrounds). */
  mono: { green: 'fill-current', red: 'fill-current', navy: 'fill-current' },
  /** Thin outline only — for large decorative use. */
  outline: { green: 'fill-none stroke-current', red: 'fill-none stroke-current', navy: 'fill-none stroke-current' },
  /** Brand colours tuned for navy backgrounds. */
  onDark: { green: 'fill-leaf-500', red: 'fill-signal-600', navy: 'fill-navy-700' },
};

/**
 * The StratonHunter mark as a scalable shape.
 * - `image`: fills the navy wedge with a photo (brand-tinted), turning the
 *   logo itself into the hero image frame.
 * - Size it with `className` (e.g. `w-full`), it keeps a square ratio.
 */
export function BrandMark({ variant = 'color', image, imageAlt = '', strokeWidth = 1.25, className }) {
  const uid = useId().replace(/:/g, '');
  const v = variants[variant];
  const stroke = variant === 'outline' ? { strokeWidth, vectorEffect: 'non-scaling-stroke' } : {};

  return (
    <svg viewBox="0 0 100 100" className={cn('block aspect-square', className)} role={image && imageAlt ? 'img' : undefined} aria-label={image ? imageAlt || undefined : undefined} aria-hidden={image && imageAlt ? undefined : true}>
      <path d={MARK.green} className={v.green} {...stroke} />
      <path d={MARK.red} className={v.red} {...stroke} />
      {image ? (
        <>
          <defs>
            <clipPath id={`wedge-${uid}`}>
              <path d={MARK.navy} />
            </clipPath>
          </defs>
          <g clipPath={`url(#wedge-${uid})`}>
            <image href={image} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" />
            <rect width="100" height="100" className="fill-navy-900/25" />
          </g>
        </>
      ) : (
        <path d={MARK.navy} className={v.navy} {...stroke} />
      )}
    </svg>
  );
}
