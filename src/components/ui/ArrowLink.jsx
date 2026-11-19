import { cn } from '../../lib/cn';
import { Icon } from './Icon';
import { Link } from './Link';

/** Text link followed by a circular arrow button. */
export function ArrowLink({ href, className, children, ...rest }) {
  return (
    <Link
      href={href}
      className={cn('group/al inline-flex items-center gap-3.5 text-sm font-semibold text-navy-800', className)}
      {...rest}
    >
      {children}
      <span className="grid size-10 flex-none place-items-center rounded-full border border-line-strong transition-colors duration-300 ease-brand group-hover/al:border-green-600 group-hover/al:bg-green-600 group-hover/al:text-white">
        <Icon
          name="arrow"
          className="transition-transform duration-350 ease-out-expo group-hover/al:translate-x-px group-hover/al:-translate-y-px group-hover/al:rotate-45"
        />
      </span>
    </Link>
  );
}
