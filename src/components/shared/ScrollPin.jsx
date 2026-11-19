import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Holds its content on screen while the visitor scrolls through `steps`
 * stages, then releases the page. Children read the pin through `usePin()`
 * and derive their stage from `trackRef` (0 → 1 across the held distance).
 *
 * Pins only on desktop-sized screens with motion allowed. If the content is a
 * little taller than the viewport it is scaled down to fit (never below 78%);
 * otherwise the section scrolls normally.
 */
const PinContext = createContext(null);
export const usePin = () => useContext(PinContext);

const QUERY = '(min-width: 64rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)';
const MIN_SCALE = 0.78;

export function ScrollPin({ steps = 4, children }) {
  const trackRef = useRef(null);
  const contentRef = useRef(null);
  const capable = useMediaQuery(QUERY);
  const [scale, setScale] = useState(1);
  const pinned = capable && scale >= MIN_SCALE;

  useEffect(() => {
    if (!capable) return undefined;
    const measure = () => {
      const el = contentRef.current;
      if (!el) return;
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--spacing-header')) * 16 || 84;
      const available = window.innerHeight - header - 32;
      setScale(Math.min(1, available / el.offsetHeight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(contentRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [capable]);

  return (
    <PinContext.Provider value={{ pinned, trackRef, steps }}>
      <div
        ref={trackRef}
        className={'scroll-pin' + (pinned ? ' is-pinned' : '')}
        style={pinned ? { '--pin-steps': steps, '--pin-scale': scale } : undefined}
      >
        <div className="scroll-pin-sticky">
          <div ref={contentRef} className="scroll-pin-content">
            {children}
          </div>
        </div>
      </div>
    </PinContext.Provider>
  );
}

/** Scrolls a pinned track so that stage `i` (of `steps`) is in its middle. */
export function scrollPinTo(trackEl, i, steps) {
  if (!trackEl) return;
  const top = trackEl.getBoundingClientRect().top + window.scrollY;
  const travel = trackEl.offsetHeight - window.innerHeight;
  window.scrollTo({ top: top + travel * ((i + 0.5) / steps), behavior: 'smooth' });
}
