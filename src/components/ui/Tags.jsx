import { cn } from '../../lib/cn';

/** Pill list for capabilities. */
export function Tags({ items, label = 'Capabilities', className }) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line-strong bg-white px-3 py-2 text-xs font-medium leading-none text-navy-800 md:px-3.5 md:py-2.5"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
