import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/** Pinned storytelling only where there is room for it and motion is welcome. */
export const PIN_QUERY = '(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)';
export const usePinned = () => useMediaQuery(PIN_QUERY);

export const clamp01 = (v) => Math.max(0, Math.min(1, v));
/** Remaps p so that [from, to] → [0, 1]. */
export const span = (p, from, to) => clamp01((p - from) / (to - from));

/**
 * One rAF-throttled scroll listener per section. Never intercepts scrolling.
 * mode 'pin'  → 0 when the section top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 * mode 'exit' → 0 at rest, 1 once the section has scrolled fully out of view (heroes).
 * mode 'view' → 0 as the section enters at the bottom, 1 as it leaves at the top.
 * Writes `--p` on the element and calls `onProgress(p)` for derived state.
 */
export function useScrollProgress({ mode = 'view', enabled = true, onProgress } = {}) {
  const ref = useRef(null);
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!enabled) {
      el.style.removeProperty('--p');
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p;
      if (mode === 'pin') p = clamp01(-box.top / Math.max(1, box.height - vh));
      else if (mode === 'exit') p = clamp01(-box.top / Math.max(1, box.height));
      else p = clamp01((vh - box.top) / (vh + box.height));
      el.style.setProperty('--p', p.toFixed(4));
      callback.current?.(p, el);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queue) : null;
    ro?.observe(el);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [mode, enabled]);

  return ref;
}

/** True once the element has entered the viewport (one-shot, observer cleaned up). */
export function useInView({ threshold = 0.2, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold, rootMargin]);
  return [ref, inView];
}

/** Scrolls so a pinned section shows the given fraction of its progress. */
export function scrollToProgress(el, p) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const travel = el.offsetHeight - window.innerHeight;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: top + travel * p + 1, behavior: reduced ? 'instant' : 'smooth' });
}
