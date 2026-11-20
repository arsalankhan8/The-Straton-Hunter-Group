import { useRef, useState } from 'react';

/**
 * State for a native scroll-snap slider (swipe = browser scrolling, so it feels native on touch).
 * Attach `trackRef` + `onScroll` to the scrolling list; its direct children are the slides.
 * `goTo(i)` scrolls to slide i; `active` follows both swipes and button presses.
 */
export function useSnapSlider() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // Offset of slide i from the first slide = the scrollLeft that snaps to it.
  const slideOffset = (track, i) => track.children[i].offsetLeft - track.children[0].offsetLeft;

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    let nearest = 0;
    for (let i = 1; i < track.children.length; i++) {
      if (Math.abs(slideOffset(track, i) - track.scrollLeft) < Math.abs(slideOffset(track, nearest) - track.scrollLeft)) nearest = i;
    }
    // The last slide can't reach its snap point when the track is scrolled to the end.
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) nearest = track.children.length - 1;
    setActive(nearest);
  };

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const index = Math.max(0, Math.min(i, track.children.length - 1));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slideOffset(track, index), behavior: smooth ? 'smooth' : 'auto' });
  };

  return { trackRef, active, onScroll, goTo };
}

/** Classes for the scrolling list on mobile; reset with md: utilities by each section for its desktop layout. */
export const snapTrackClass =
  'relative -mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
