import { useEffect, useState } from 'react';
import { Download, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  activeSection: 'builder' | 'presets' | 'saved';
  savedCount: number;
  stageBackdrop: 'dark' | 'light';
  onToggleStageBackdrop: () => void;
  onQuickDownload: () => void;
  onNavigate: (section: 'builder' | 'presets' | 'saved') => void;
}

export function Navbar({
  activeSection,
  savedCount,
  stageBackdrop,
  onToggleStageBackdrop,
  onQuickDownload,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            onNavigate('builder');
          }}
        >
          <span className="brand-mark__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="2.5" y="2.5" width="7" height="7" rx="2.2" stroke="#AB9FF2" strokeWidth="2.2" />
              <rect x="4.8" y="4.8" width="2.4" height="2.4" rx="0.8" fill="#FDFCFE" />
              <rect x="14.5" y="2.5" width="7" height="7" rx="2.2" stroke="#AB9FF2" strokeWidth="2.2" />
              <rect x="16.8" y="4.8" width="2.4" height="2.4" rx="0.8" fill="#FDFCFE" />
              <rect x="2.5" y="14.5" width="7" height="7" rx="2.2" stroke="#AB9FF2" strokeWidth="2.2" />
              <rect x="4.8" y="16.8" width="2.4" height="2.4" rx="0.8" fill="#FDFCFE" />
              <rect x="14.5" y="14.5" width="3" height="3" rx="1" fill="#E2DFFE" />
              <rect x="18.5" y="18.5" width="3" height="3" rx="1" fill="#AB9FF2" />
              <rect x="18.5" y="14.5" width="3" height="3" rx="1" fill="#FDFCFE" />
              <rect x="14.5" y="18.5" width="3" height="3" rx="1" fill="#FDFCFE" />
            </svg>
          </span>
          <span>qr studio</span>
        </a>

        <nav className="nav-pill" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-pill__link ${activeSection === 'builder' ? 'nav-pill__link--active' : ''}`}
            onClick={() => onNavigate('builder')}
          >
            Builder
          </button>
          <button
            type="button"
            className={`nav-pill__link ${activeSection === 'presets' ? 'nav-pill__link--active' : ''}`}
            onClick={() => onNavigate('presets')}
          >
            Themes
          </button>
          <button
            type="button"
            className={`nav-pill__link ${activeSection === 'saved' ? 'nav-pill__link--active' : ''}`}
            onClick={() => onNavigate('saved')}
          >
            Saved
            {savedCount > 0 && <span className="nav-pill__badge">{savedCount}</span>}
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onToggleStageBackdrop}
            title={`Switch preview stage to ${stageBackdrop === 'dark' ? 'light' : 'dark'}`}
            aria-label="Toggle preview stage backdrop"
          >
            {stageBackdrop === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`nav-cta ${scrolled ? 'nav-cta--scrolled' : ''}`}
            onClick={onQuickDownload}
          >
            <Download size={16} />
            <span>Download PNG</span>
          </button>
        </div>
      </div>
    </header>
  );
}
