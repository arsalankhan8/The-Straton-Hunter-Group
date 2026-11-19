import { cn } from '../../lib/cn';

/** Centered page column with the global fluid gutter. */
export function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('shell', className)} {...rest}>
      {children}
    </Tag>
  );
}
