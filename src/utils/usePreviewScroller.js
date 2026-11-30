import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function findScrollParent(node) {
  let curr = node?.parentElement;
  while (curr && curr !== document.body && curr !== document.documentElement) {
    const style = window.getComputedStyle(curr);
    if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
      return curr;
    }
    curr = curr.parentElement;
  }
  return null;
}

/**
 * Resolves the active scroll container (PreviewStage desktop wrapper vs mobile phone bezel
 * vs full window) and refreshes GSAP ScrollTrigger on mount and viewport toggles.
 */
export function usePreviewScroller(rootRef, active) {
  const [scroller, setScroller] = useState(null);

  useEffect(() => {
    if (!active || !rootRef.current) {
      setScroller(null);
      return undefined;
    }

    const syncScroller = () => {
      const sp = findScrollParent(rootRef.current);
      setScroller(sp);
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 220);
    };

    syncScroller();

    window.addEventListener('wedora:viewport-change', syncScroller);
    window.addEventListener('resize', syncScroller);

    return () => {
      window.removeEventListener('wedora:viewport-change', syncScroller);
      window.removeEventListener('resize', syncScroller);
    };
  }, [active, rootRef]);

  return scroller;
}
