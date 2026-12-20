import { useEffect, useRef } from 'react';

interface HearthFlameMascotProps {
  className?: string;
  bodyFill?: string;
  eyeFill?: string;
}

export function HearthFlameMascot({
  className = 'brand-mark__flame',
  bodyFill = 'currentColor',
  eyeFill = 'var(--bg-canvas)',
}: HearthFlameMascotProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const eyesRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const svg = svgRef.current;
        const eyes = eyesRef.current;
        if (!svg || !eyes) return;

        const rect = svg.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.64;

        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        // Smoothly ramp travel distance as cursor moves away from the mascot
        const strength = Math.min(1, dist / 200);
        const maxX = 14;
        const maxY = 11;
        const tx = Math.cos(angle) * maxX * strength;
        const ty = Math.sin(angle) * maxY * strength;

        eyes.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
      });
    };

    const handlePointerLeave = () => {
      if (eyesRef.current) {
        eyesRef.current.style.transform = 'translate(0px, 0px)';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      width="166.608"
      height="208.888"
      viewBox="0 0 166.608 208.888"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M100.234 0.0527344C101.73 -0.144865 103.568 0.227028 104.893 0.822266C110.527 3.3564 110.234 8.94394 110.614 14.1357C110.856 17.4328 112.048 21.5051 113.139 24.6572C114.254 27.6186 115.591 30.9794 117.218 33.6924C130.698 56.1536 152.363 72.2769 161.327 97.6973C165.623 109.876 167.338 122.227 166.325 135.212C166.179 137.09 165.812 138.971 165.516 140.83C164.678 147.633 162.543 154.059 159.756 160.319C151.615 178.624 136.463 193.25 118.285 201.505C115.021 202.987 111.497 204.199 108.072 205.245C91.7647 210.15 74.366 210.101 58.085 205.105C55.4009 204.274 53.4987 203.686 50.8887 202.526C48.0146 201.267 45.8126 200.382 42.959 198.859C30.5466 192.185 20.0242 182.479 12.3721 170.645C-10.5143 134.935 -0.652976 87.3162 33.7354 62.792C37.9032 60.0191 42.0397 55.9787 47.4189 57.8525C51.7591 59.3643 53.6847 62.7397 53.9346 67.1973C54.1697 71.3911 54.775 75.861 56.6729 79.6934C56.769 76.536 57.2693 72.7825 57.6904 69.6445C60.0974 51.7062 65.5659 34.2036 76.3623 19.501C81.0884 13.0832 86.8792 7.52252 93.4834 3.06055C96.0274 1.37537 97.1955 0.520595 100.234 0.0527344Z"
        fill={bodyFill}
      />
      <g ref={eyesRef} className="mascot-eyes">
        <ellipse cx="63.2617" cy="141.155" rx="10.744" ry="24.173" fill={eyeFill} />
        <ellipse cx="103.849" cy="141.155" rx="10.744" ry="24.173" fill={eyeFill} />
      </g>
    </svg>
  );
}
