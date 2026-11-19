import { cn } from '../../lib/cn';

const tones = {
  green: 'text-green-600 before:bg-leaf-500',
  light: 'text-white/80 before:bg-lime-400',
  lime: 'text-lime-400 before:bg-lime-400',
};

/**
 * Small uppercase kicker above section headings. The marker is a tiny
 * "leaf" — a square with one curved corner, taken from the logo mark.
 */
export function Eyebrow({ as: Tag = 'p', tone = 'green', className, children, ...rest }) {
  return (
    <Tag
      className={cn(
        'mb-6 inline-flex items-center gap-3 text-sm font-medium tracking-normal',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
