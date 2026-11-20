import { cn } from '../../lib/cn';

const tones = {
  green: 'text-green-600',
  light: 'text-white/80',
  lime: 'text-lime-400',
};

/**
 * Small uppercase kicker above section headings. No marker: a `before:` class
 * here would create an empty pseudo-element that the flex gap indents the text by.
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
