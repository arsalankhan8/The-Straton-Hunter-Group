import { useEffect } from 'react';

/** Calls `callback` (rAF-throttled) on scroll, resize and once on mount. */
export function useScrollFrame(callback) {
  useEffect(() => {
    let ticking = false;
    let frame;
    const run = () => {
      callback();
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [callback]);
}
