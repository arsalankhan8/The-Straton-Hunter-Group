import { useEffect, useRef, useState } from 'react';

export function getFranchiseSequenceState(distance, travel, count = 3) {
  const progress = travel > 0 ? Math.max(0, Math.min(1, distance / travel)) : 0;
  return { progress, stage: Math.min(count - 1, Math.floor(progress * count)) };
}

export function useFranchiseSequence(count) {
  const sequenceRef = useRef(null);
  const panelRef = useRef(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const sequence = sequenceRef.current;
    const panel = panelRef.current;
    if (!sequence || !panel) return;
    const media = window.matchMedia('(min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = parseFloat(getComputedStyle(panel).top) || 0;
      const fits = panel.scrollHeight <= window.innerHeight - top + 2;
      const enabled = media.matches && fits;
      sequence.dataset.pinned = String(enabled);
      setPinned(enabled);
      if (!enabled) return;
      const travel = sequence.offsetHeight - panel.offsetHeight;
      const state = getFranchiseSequenceState(top - sequence.getBoundingClientRect().top, travel, count);
      panel.style.setProperty('--fg-sequence-progress', state.progress.toFixed(4));
      setActive(state.stage);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    const observer = new ResizeObserver(queue);
    observer.observe(panel);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    media.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', queue);
    };
  }, [count]);

  const selectStage = (index) => {
    if (!pinned) { setActive(index); return; }
    const sequence = sequenceRef.current;
    const panel = panelRef.current;
    const top = parseFloat(getComputedStyle(panel).top) || 0;
    const start = window.scrollY + sequence.getBoundingClientRect().top - top;
    const travel = sequence.offsetHeight - panel.offsetHeight;
    window.scrollTo({ top: start + travel * ((index + .5) / count), behavior: 'smooth' });
  };

  return { sequenceRef, panelRef, active, pinned, selectStage };
}
