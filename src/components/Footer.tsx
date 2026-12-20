import { ArrowUp, ArrowUpRight, Sparkles, Moon, Sun } from 'lucide-react';
import type { ContentMode } from '../types/qr';
import hearthNavMaroon from '../assets/hearth-nav-maroon.svg';
import hearthNavPink from '../assets/hearth-nav-pink.svg';

interface FooterProps {
  themeMode: 'light' | 'dark';
  onNavigate: (section: 'builder' | 'presets' | 'saved') => void;
  onSelectMode: (mode: ContentMode) => void;
  onReplayWelcome: () => void;
  onToggleTheme: () => void;
}

export function Footer({
  themeMode,
  onNavigate,
  onSelectMode,
  onReplayWelcome,
  onToggleTheme,
}: FooterProps) {
  const jumpToMode = (mode: ContentMode) => {
    onSelectMode(mode);
    const el = document.getElementById('builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-backdrop">
      <div className="footer-card">
        <div className="footer-top">
          {/* Left: Brand manifesto + privacy pill */}
          <div className="footer-brand">
            <a
              href="#top"
              className="brand-mark"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
            >
              <img
                src={themeMode === 'dark' ? hearthNavPink : hearthNavMaroon}
                alt=""
                aria-hidden="true"
                className="brand-mark__flame"
              />
              <span className="brand-mark__word">
                <span className="brand-mark__hea">hea</span>
                <span className="brand-mark__r">r</span>
                <span>th</span>
              </span>
              <span className="brand-mark__qr">QR</span>
            </a>

            <h2 className="footer-headline">
              Free forever.
              <br />
              Tell Big QR <span className="footer-headline__accent">we said hi.</span>
            </h2>

            <p className="footer-card__note">
              Completely free, completely customizable, zero trackers, zero uploads, every QR code
              is rendered locally in your browser.
            </p>

            <div className="footer-status-row">
              <span className="footer-status-pill">
                <span className="footer-status-dot" />
                <span>100% client-side</span>
              </span>
              <button
                type="button"
                className="footer-replay-pill"
                onClick={onReplayWelcome}
              >
                <Sparkles size={14} />
                <span>Replay helloooow</span>
              </button>
            </div>
          </div>

          {/* Right: Phantom-style clean navigation columns */}
          <div className="footer-columns">
            <div className="footer-col">
              <div className="footer-col__title">Studio</div>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate('builder')}
              >
                Builder
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate('presets')}
              >
                Themes &amp; Branding
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate('saved')}
              >
                Saved QRs
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={onToggleTheme}
              >
                <span>{themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                {themeMode === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              </button>
            </div>

            <div className="footer-col">
              <div className="footer-col__title">Formats</div>
              <button
                type="button"
                className="footer-link"
                onClick={() => jumpToMode('url')}
              >
                Website Link
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => jumpToMode('wifi')}
              >
                Wi-Fi Network
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => jumpToMode('vcard')}
              >
                Contact Card
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => jumpToMode('wallet')}
              >
                Crypto Wallet
              </button>
            </div>

            <div className="footer-col">
              <div className="footer-col__title">Ecosystem</div>
              <a
                className="footer-link"
                href="https://hearth-prototype-v1.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                <span>Hearth Habit</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                className="footer-link"
                href="https://github.com/salsazakaria/qr-code-studio"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Meta & Chunky Action Pills */}
        <div className="footer-bottom">
          <span className="footer-legal">© 2027 hearth</span>

          <div className="footer-links">
            <div className="footer-socials">
              <a
                className="footer-icon-btn"
                href="https://x.com/salsa_creates"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow on X"
                title="Follow @salsa_creates on X"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                className="footer-pill"
                href="https://github.com/salsazakaria/qr-code-studio"
                target="_blank"
                rel="noreferrer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z" />
                </svg>
                <span className="footer-github-full">View on GitHub</span>
                <span className="footer-github-short">GitHub</span>
              </a>
            </div>

            <button
              type="button"
              className="footer-pill footer-pill--top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <ArrowUp size={15} />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
