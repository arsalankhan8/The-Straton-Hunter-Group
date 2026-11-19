import { cn } from '../../lib/cn';

const tones = {
  green: 'text-green-600',
  greenDark: 'text-green-700',
  lime: 'text-lime-400',
  muted: 'text-ink-3',
};

/** Uppercase meta text: step numbers, categories, roles. */
export function Label({ as: Tag = 'span', tone = 'muted', className, children, ...rest }) {
  return (
    <Tag className={cn('text-xs tracking-normal', tones[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}
