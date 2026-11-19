import { cn } from '../../lib/cn';
import { BAND_CURVE } from './shapes';

const fills = {
  white: 'text-white',
  paper: 'text-paper',
  mist: 'text-mist',
  navy: 'text-navy-900',
};

/**
 * Section edge shaped like the logo's rising curve.
 * Place it as the LAST child of a `relative` section; it fills with the
 * colour of the NEXT section so the two meet along the curve.
 * `position="top"` mirrors it for the top edge of a section.
 */
export function CurveEdge({ fill = 'white', position = 'bottom', accent = true, className }) {
  const { p0, c1, c2, p1 } = BAND_CURVE;
  const top = position === 'top';
  const area = `M${p0} C${c1} ${c2} ${p1} V100 H0 Z`;
  const line = `M${p0} C${c1} ${c2} ${p1}`;

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 h-curve', top ? 'top-0 rotate-180' : 'bottom-0', fills[fill], className)}
    >
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={area} className="fill-current" />
        {/* thin lime accent riding just above the curve, like the logo's gap */}
        {accent && (
          <path d={line} transform="translate(0 -6)" className="fill-none stroke-lime-400/70" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        )}
      </svg>
    </div>
  );
}
