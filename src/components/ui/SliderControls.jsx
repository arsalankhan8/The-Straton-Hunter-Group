import { cn } from '../../lib/cn';
import { Icon } from './Icon';

/**
 * Dots + previous/next arrows for a useSnapSlider() track (mobile only by default).
 * `labels` names each slide for the dot buttons; `noun` is used in the arrow labels ("Next partner").
 */
export function SliderControls({ labels, active, goTo, controls, noun = 'slide', className }) {
  const last = labels.length - 1;
  return (
    <div className={cn('mt-6 flex items-center justify-between md:hidden', className)}>
      <div className="flex items-center gap-2">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${label}`}
            aria-current={i === active || undefined}
            className={cn('h-1.5 rounded-full transition-all duration-500 ease-out-expo', i === active ? 'w-7 bg-navy-800' : 'w-1.5 bg-line-strong')}
          />
        ))}
      </div>
      <div className="flex gap-2">
        {[
          { dir: -1, label: `Previous ${noun}`, disabled: active === 0 },
          { dir: 1, label: `Next ${noun}`, disabled: active === last },
        ].map((b) => (
          <button
            key={b.dir}
            type="button"
            onClick={() => goTo(active + b.dir)}
            disabled={b.disabled}
            aria-label={b.label}
            aria-controls={controls}
            className="grid size-12 place-items-center rounded-full border border-line-strong bg-white text-navy-800 transition-colors duration-300 active:bg-navy-800 active:text-white disabled:opacity-35"
          >
            <Icon name="right" className={b.dir < 0 ? 'rotate-180' : undefined} />
          </button>
        ))}
      </div>
    </div>
  );
}
