import { useEffect, useRef, useState } from 'react';

/**
 * Triggers a one-time bouncy horizontal peek animation when a horizontally
 * scrollable tab bar scrolls into view on mobile/narrow screens.
 */
export function useScrollPeek() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [peeking, setPeeking] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let hasPeeked = false;
    let delayTimer: number | null = null;
    let endTimer: number | null = null;

    const cancelPeek = () => {
      hasPeeked = true;
      if (delayTimer) window.clearTimeout(delayTimer);
      if (endTimer) window.clearTimeout(endTimer);
      setPeeking(false);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || hasPeeked) continue;
          // Only peek when the bar actually overflows horizontally (mobile / narrow screens)
          if (el.scrollWidth <= el.clientWidth + 8) continue;

          hasPeeked = true;
          observer.disconnect();

          delayTimer = window.setTimeout(() => {
            if (el.scrollLeft > 4) return;
            setPeeking(true);
            endTimer = window.setTimeout(() => {
              setPeeking(false);
            }, 1150);
          }, 240);
        }
      },
      { threshold: 0.65 }
    );

    observer.observe(el);
    el.addEventListener('touchstart', cancelPeek, { passive: true, once: true });
    el.addEventListener('pointerdown', cancelPeek, { passive: true, once: true });

    return () => {
      observer.disconnect();
      if (delayTimer) window.clearTimeout(delayTimer);
      if (endTimer) window.clearTimeout(endTimer);
      el.removeEventListener('touchstart', cancelPeek);
      el.removeEventListener('pointerdown', cancelPeek);
    };
  }, []);

  return { barRef, peeking };
}
