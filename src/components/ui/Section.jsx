import { cn } from '../../lib/cn';

const tones = {
  white: 'bg-white',
  paper: 'bg-paper',
  mist: 'bg-mist',
  navy: 'surface-dark bg-navy-900 text-white/70',
};

const spacings = {
  default: 'py-section',
  tight: 'py-section-tight',
  flushTop: 'pt-0 pb-section-tight',
  none: '',
};

/** Page section: one prop for background tone, one for vertical rhythm. */
export function Section({ as: Tag = 'section', tone = 'white', spacing = 'default', className, children, ...rest }) {
  return (
    <Tag className={cn('relative', tones[tone], spacings[spacing], className)} {...rest}>
      {children}
    </Tag>
  );
}
