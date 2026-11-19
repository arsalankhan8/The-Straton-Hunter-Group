import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The ONLY component that renders a native anchor. Every other component and
 * section navigates through <Link>, <Button href> or <ArrowLink>.
 *
 * - Internal paths ("/franchise-growth", "/#contact", "#contact") go through
 *   React Router (no page reload); <ScrollManager> handles the scrolling.
 * - External URLs render a normal anchor; `newTab` opens a new tab safely.
 * - Unstyled by design: pass `className` for layout/visual styles.
 */
const isInternal = (href = '') => href.startsWith('#') || (href.startsWith('/') && !href.startsWith('//'));

export const Link = forwardRef(function Link({ href, newTab = false, children, ...rest }, ref) {
  if (isInternal(href) && !newTab) {
    return (
      <RouterLink ref={ref} to={href} {...rest}>
        {children}
      </RouterLink>
    );
  }
  return (
    <a ref={ref} href={href} {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
      {children}
    </a>
  );
});
