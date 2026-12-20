import { useEffect, useRef, useState } from 'react';

interface DownloadBurstProps {
  format: 'PNG' | 'SVG';
  onTriggerDownload: () => void;
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'heart' | 'sparkle' | 'pill' | 'dot';
  alpha: number;
  decay: number;
}

const COLORS = [
  '#EC9FD2',
  '#FFE4F6',
  '#D96BB6',
  '#FFD3BF',
  '#FAE59A',
  '#2EC08B',
  '#FFFFFF',
];

function playDopamineChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Warm ascending Hearth arpeggio (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === notes.length - 1 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);

      const start = now + i * 0.065;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(i === notes.length - 1 ? 0.09 : 0.06, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.42);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Audio playback optional
  }
}

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 1.3, -s * 0.1, -s * 0.9, -s * 1.2, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.9, -s * 1.2, s * 1.3, -s * 0.1, 0, s * 0.65);
  ctx.fill();
}

function drawSparkle(ctx: CanvasRenderingContext2D, size: number) {
  const r = size * 0.7;
  const inner = r * 0.28;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function DownloadBurst({
  format,
  onTriggerDownload,
  onComplete,
}: DownloadBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'charge' | 'burst' | 'exit'>('charge');
  const triggerRef = useRef(onTriggerDownload);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    triggerRef.current = onTriggerDownload;
    completeRef.current = onComplete;
  }, [onTriggerDownload, onComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      triggerRef.current();
      const t = window.setTimeout(() => completeRef.current(), 250);
      return () => window.clearTimeout(t);
    }

    const burstTimer = window.setTimeout(() => {
      setPhase('burst');
      playDopamineChime();
    }, 280);

    const downloadTimer = window.setTimeout(() => {
      triggerRef.current();
    }, 640);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 1160);

    const doneTimer = window.setTimeout(() => {
      completeRef.current();
    }, 1480);

    return () => {
      window.clearTimeout(burstTimer);
      window.clearTimeout(downloadTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'burst') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cx = w / 2;
    const cy = h / 2 - 12;
    const shapes: Particle['shape'][] = ['heart', 'sparkle', 'pill', 'dot'];

    const particles: Particle[] = Array.from({ length: 44 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 44 + (Math.random() - 0.5) * 0.25;
      const speed = 5.5 + Math.random() * 11.5;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 7 + Math.random() * 9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: COLORS[i % COLORS.length],
        shape: shapes[i % shapes.length],
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
      };
    });

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0.01) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.955;
        p.vy = p.vy * 0.955 + 0.26;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, p.alpha - p.decay);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.shape === 'sparkle') {
          drawSparkle(ctx, p.size);
        } else if (p.shape === 'pill') {
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.6, -p.size * 0.28, p.size * 1.2, p.size * 0.56, p.size * 0.28);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (alive) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  return (
    <div
      className={`dl-overlay ${phase === 'exit' ? 'dl-overlay--exit' : ''}`}
      role="status"
      aria-live="polite"
    >
      <canvas ref={canvasRef} className="dl-canvas" aria-hidden="true" />

      <div className="dl-center">
        <div className={`dl-badge dl-badge--${phase}`}>
          {phase !== 'charge' && (
            <>
              <span className="dl-ring dl-ring--1" aria-hidden="true" />
              <span className="dl-ring dl-ring--2" aria-hidden="true" />
            </>
          )}

          {phase === 'charge' ? (
            <svg
              className="dl-flame"
              width="44"
              height="55"
              viewBox="0 0 166.608 208.888"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M100.234 0.0527344C101.73 -0.144865 103.568 0.227028 104.893 0.822266C110.527 3.3564 110.234 8.94394 110.614 14.1357C110.856 17.4328 112.048 21.5051 113.139 24.6572C114.254 27.6186 115.591 30.9794 117.218 33.6924C130.698 56.1536 152.363 72.2769 161.327 97.6973C165.623 109.876 167.338 122.227 166.325 135.212C166.179 137.09 165.812 138.971 165.516 140.83C164.678 147.633 162.543 154.059 159.756 160.319C151.615 178.624 136.463 193.25 118.285 201.505C115.021 202.987 111.497 204.199 108.072 205.245C91.7647 210.15 74.366 210.101 58.085 205.105C55.4009 204.274 53.4987 203.686 50.8887 202.526C48.0146 201.267 45.8126 200.382 42.959 198.859C30.5466 192.185 20.0242 182.479 12.3721 170.645C-10.5143 134.935 -0.652976 87.3162 33.7354 62.792C37.9032 60.0191 42.0397 55.9787 47.4189 57.8525C51.7591 59.3643 53.6847 62.7397 53.9346 67.1973C54.1697 71.3911 54.775 75.861 56.6729 79.6934C56.769 76.536 57.2693 72.7825 57.6904 69.6445C60.0974 51.7062 65.5659 34.2036 76.3623 19.501C81.0884 13.0832 86.8792 7.52252 93.4834 3.06055C96.0274 1.37537 97.1955 0.520595 100.234 0.0527344ZM63.2617 116.982C57.3285 116.983 52.5176 127.805 52.5176 141.155C52.5176 154.505 57.3286 165.327 63.2617 165.327C69.1949 165.327 74.0048 154.505 74.0049 141.155C74.0049 127.805 69.1949 116.983 63.2617 116.982ZM103.849 116.982C97.9155 116.983 93.1055 127.806 93.1055 141.155C93.1055 154.505 97.9155 165.326 103.849 165.327C109.782 165.327 114.592 154.505 114.592 141.155C114.592 127.805 109.782 116.982 103.849 116.982Z"
                fill="#1B1A1A"
              />
            </svg>
          ) : (
            <svg
              className="dl-check"
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="dl-check__path"
                d="M13 27.5L22.5 36.5L39.5 16.5"
                stroke="#1B1A1A"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        <div className={`dl-label ${phase !== 'charge' ? 'dl-label--show' : ''}`}>
          Fresh off the hearth — {format} ready!
        </div>
      </div>
    </div>
  );
}
