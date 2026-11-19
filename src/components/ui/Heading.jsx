import { cn } from '../../lib/cn';

const sizes = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
  h5: 'text-h5',
  h6: 'text-h6',
};

const tones = {
  dark: 'text-navy-800',
  light: 'text-white',
  muted: 'text-ink-3',
  inherit: '',
};

/**
 * Semantic level (`as`) and visual size (`size`) are independent, so the
 * document outline stays correct while the look follows the type scale.
 */
export function Heading({ as: Tag = 'h2', size = 'h2', tone = 'dark', className, children, ...rest }) {
  return (
    <Tag className={cn('font-display text-balance', sizes[size], tones[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}
