import { cn } from '../../lib/cn';
import { Eyebrow } from './Eyebrow';
import { Heading } from './Heading';
import { Reveal } from './Reveal';
import { Text } from './Text';

/**
 * Standard section intro: eyebrow + heading, with optional `aside` copy
 * (two-column split) or an `action` such as a button (heading row).
 */
export function SectionHeader({ id, eyebrow, title, titleSize = 'h2', aside, action, tone = 'dark', titleClassName, className }) {
  const light = tone === 'light';
  return (
    <div
      className={cn(
        'mb-block',
        aside && 'grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16',
        action && 'flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div>
        <Reveal>
          <Eyebrow tone={light ? 'light' : 'green'}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal order={1}>
          <Heading id={id} size={titleSize} tone={light ? 'light' : 'dark'} className={cn('max-w-[20ch] lg:max-w-[16ch]', action && 'lg:max-w-[24ch]', titleClassName)}>
            {title}
          </Heading>
        </Reveal>
      </div>
      {aside && (
        <Reveal order={2}>
          <Text size="lead" tone={light ? 'light' : 'default'} className="max-w-[44ch] lg:pb-1.5">
            {aside}
          </Text>
        </Reveal>
      )}
      {action && (
        <Reveal order={2} className="flex-none">
          {action}
        </Reveal>
      )}
    </div>
  );
}
