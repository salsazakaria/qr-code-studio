import { useEffect, useRef, useState } from 'react';

/**
 * Triggers a bouncy horizontal peek animation every time a horizontally
 * scrollable tab bar scrolls back into view on mobile/narrow screens.
 */
export function useScrollPeek() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [peeking, setPeeking] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let wasInView = false;
    let delayTimer: number | null = null;
    let endTimer: number | null = null;

    const clearTimers = () => {
      if (delayTimer) {
        window.clearTimeout(delayTimer);
        delayTimer = null;
      }
      if (endTimer) {
        window.clearTimeout(endTimer);
        endTimer = null;
      }
    };

    const cancelCurrentPeek = () => {
      clearTimers();
      setPeeking(false);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.55) {
            if (wasInView) continue;
            wasInView = true;

            if (el.scrollWidth <= el.clientWidth + 8) continue;

            clearTimers();
            delayTimer = window.setTimeout(() => {
              if (el.scrollLeft > 4) return;
              setPeeking(true);
              endTimer = window.setTimeout(() => {
                setPeeking(false);
              }, 1150);
            }, 200);
          } else if (!entry.isIntersecting) {
            wasInView = false;
            cancelCurrentPeek();
          }
        }
      },
      { threshold: [0, 0.55] }
    );

    observer.observe(el);
    el.addEventListener('touchstart', cancelCurrentPeek, { passive: true });
    el.addEventListener('pointerdown', cancelCurrentPeek, { passive: true });

    return () => {
      observer.disconnect();
      clearTimers();
      el.removeEventListener('touchstart', cancelCurrentPeek);
      el.removeEventListener('pointerdown', cancelCurrentPeek);
    };
  }, []);

  return { barRef, peeking };
}
