import { useEffect, useRef, useState } from 'react';

/** One cleaned-up, rAF-throttled chapter observer; never intercepts page scrolling. */
export function useManufacturingMotion(onProgress) {
  const ref = useRef(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, (viewport * .85 - box.top) / (box.height + viewport * .15)));
      element.style.setProperty('--mfg-progress', progress.toFixed(4));
      onProgress?.(progress);
      if (box.top < viewport * .9 && box.bottom > 0) setEntered(true);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queue) : null;
    observer?.observe(element);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    media.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', queue);
    };
  }, [onProgress]);
  return { ref, entered };
}

