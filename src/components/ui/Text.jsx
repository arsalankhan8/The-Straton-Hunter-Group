import { cn } from '../../lib/cn';

const sizes = {
  lead: 'text-lead',
  body: 'text-body',
  sm: 'text-sm',
  xs: 'text-xs',
};

const tones = {
  inherit: '',
  default: 'text-ink-2',
  strong: 'text-ink',
  muted: 'text-ink-3',
  heading: 'text-navy-800',
  light: 'text-white/75',
};

/** Body copy. `lead` defaults to the stronger ink colour; others inherit. */
export function Text({ as: Tag = 'p', size = 'body', tone, className, children, ...rest }) {
  const resolvedTone = tone ?? (size === 'lead' ? 'strong' : 'inherit');
  return (
    <Tag className={cn(sizes[size], tones[resolvedTone], className)} {...rest}>
      {children}
    </Tag>
  );
}
