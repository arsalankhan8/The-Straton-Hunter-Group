import { useSyncExternalStore } from 'react';

/** Subscribes to a CSS media query and returns whether it currently matches. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Breakpoints mirror the tokens in styles/index.css */
export const MQ = {
  md: '(min-width: 48rem)',
  lg: '(min-width: 64rem)',
  nav: '(min-width: 84rem)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};
