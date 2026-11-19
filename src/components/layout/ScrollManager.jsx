import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll behaviour for client-side navigation:
 * - new page, no hash  → jump to top
 * - link with a hash   → scroll to that element (smooth on the same page)
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPath = useRef(pathname);

  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;

    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    // Wait a frame so a newly rendered page has laid out.
    const id = requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: samePage && !reducedMotion ? 'smooth' : 'instant' });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash, key]);

  return null;
}
