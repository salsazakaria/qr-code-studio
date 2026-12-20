import { useEffect, useState } from 'react';

interface WelcomeSplashProps {
  onFinish: () => void;
}

export function WelcomeSplash({ onFinish }: WelcomeSplashProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 1100 : 2750;
    const unmountDelay = prefersReduced ? 1400 : 3200;

    const exitTimer = window.setTimeout(() => setExiting(true), exitDelay);
    const doneTimer = window.setTimeout(() => onFinish(), unmountDelay);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setExiting(true);
        window.setTimeout(() => onFinish(), 320);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onFinish]);

  const handleDismiss = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => onFinish(), 320);
  };

  return (
    <div
      className={`welcome-overlay ${exiting ? 'welcome-overlay--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Hearth QR"
      onClick={handleDismiss}
    >
      {/* Gooey metaball merge filter (hidden SVG defs) */}
      <svg className="welcome-defs" aria-hidden="true">
        <defs>
          <filter id="hearth-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="welcome-stage">
        {/* Speech bubble popping out to the left of the mascot, matching reference */}
        <div className="welcome-bubble">
          <span className="welcome-bubble__text">Hi, welcome!</span>
          <svg
            className="welcome-bubble__tail"
            width="22"
            height="28"
            viewBox="0 0 22 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 2C5 10 13 13 21 14C13 15 5 18 0 26V2Z"
              fill="#EC9FD2"
            />
          </svg>
        </div>

        {/* Mascot badge with converging metaball droplets + animated Hearth flame */}
        <div className="welcome-avatar-wrap">
          <div className="welcome-blobs" aria-hidden="true">
            <span className="welcome-blob welcome-blob--1" />
            <span className="welcome-blob welcome-blob--2" />
            <span className="welcome-blob welcome-blob--3" />
            <span className="welcome-blob welcome-blob--core" />
          </div>

          <div className="welcome-avatar" aria-hidden="true">
            <svg
              className="welcome-mascot"
              width="54"
              height="68"
              viewBox="0 0 273.067 342.364"
              fill="none"
            >
              {/* Official Hearth Flame Body */}
              <path
                className="welcome-mascot__body"
                d="M164.281 0.0875582C166.733 -0.236506 169.745 0.373436 171.916 1.34914C181.151 5.50252 180.67 14.6589 181.293 23.1681C181.69 28.5722 183.644 35.2466 185.432 40.4131C187.261 45.267 189.451 50.7757 192.118 55.2224C214.212 92.0358 249.718 118.46 264.411 160.124C271.451 180.084 274.263 200.327 272.603 221.61C272.364 224.688 271.761 227.771 271.276 230.818C269.903 241.968 266.405 252.499 261.837 262.76C248.494 292.762 223.659 316.732 193.866 330.262C188.516 332.692 182.74 334.677 177.128 336.393C150.4 344.432 121.884 344.352 95.1992 336.163C90.8 334.801 87.6832 333.837 83.4054 331.936C78.6949 329.872 75.0864 328.423 70.4094 325.928C50.0654 314.988 32.8198 299.08 20.2779 279.683C-17.2328 221.156 -1.07067 143.109 55.2915 102.915C62.1224 98.3699 68.9017 91.7493 77.7181 94.8205C84.8317 97.2983 87.9879 102.829 88.3974 110.135C88.7827 117.009 89.7748 124.335 92.8856 130.617C93.0431 125.442 93.8633 119.29 94.5536 114.147C98.4985 84.746 107.462 56.0604 125.157 31.9631C132.903 21.4444 142.393 12.3306 153.218 5.01746C157.387 2.25548 159.3 0.854372 164.281 0.0875582Z"
              />

              {/* Classic Oval Eyes (blink then swap to hearts) */}
              <g className="welcome-mascot__oval-eyes">
                <ellipse cx="103.691" cy="231.351" rx="17.6082" ry="39.6184" fill="#EC9FD2" />
                <ellipse cx="170.211" cy="231.352" rx="17.6082" ry="39.6184" fill="#EC9FD2" />
              </g>

              {/* Cute Heart Eyes pop (homage to reference frame 00:02) */}
              <g className="welcome-mascot__heart-eyes">
                <path
                  d="M103.7 259C103.7 259 77 240.5 77 221.2C77 210.5 85.2 203 94.5 203C100.1 203 103.7 206.8 103.7 209.6C103.7 206.8 107.3 203 112.9 203C122.2 203 130.4 210.5 130.4 221.2C130.4 240.5 103.7 259 103.7 259Z"
                  fill="#EC9FD2"
                />
                <path
                  d="M170.2 259C170.2 259 143.5 240.5 143.5 221.2C143.5 210.5 151.7 203 161 203C166.6 203 170.2 206.8 170.2 209.6C170.2 206.8 173.8 203 179.4 203C188.7 203 196.9 210.5 196.9 221.2C196.9 240.5 170.2 259 170.2 259Z"
                  fill="#EC9FD2"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="welcome-skip"
        onClick={(e) => {
          e.stopPropagation();
          handleDismiss();
        }}
      >
        Tap anywhere to enter
      </button>
    </div>
  );
}
