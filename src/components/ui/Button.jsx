import { cn } from '../../lib/cn';
import { Icon } from './Icon';
import { Link } from './Link';

const variants = {
  primary: 'bg-green-600 text-white hover:bg-green-700',
  dark: 'bg-navy-800 text-white hover:bg-blue-600',
  outline: 'border-line-strong text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-white',
  ghostLight: 'border-white/40 text-white hover:border-white hover:bg-white hover:text-navy-900',
  lime: 'bg-lime-400 text-navy-900 hover:bg-white',
};

const sizes = {
  md: 'min-h-12 px-5.5 py-3.5 text-sm',
  lg: 'min-h-14 px-7 py-4.5 text-body',
};

/**
 * Renders a <Link> when `href` is given, otherwise a <button>.
 * `arrow` appends the diagonal arrow icon that nudges on hover.
 */
export function Button({ href, variant = 'primary', size = 'md', block = false, arrow = false, className, children, ...rest }) {
  const classes = cn(
    'group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-transparent',
    'font-body font-semibold leading-none tracking-[-0.005em]',
    'transition-colors duration-300 ease-brand',
    variants[variant],
    sizes[size],
    block && 'w-full',
    className,
  );

  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          name="arrow"
          className="transition-transform duration-350 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
