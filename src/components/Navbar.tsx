import { useEffect, useState } from 'react';
import { Download, Moon, Sun } from 'lucide-react';
import hearthNavMaroon from '../assets/hearth-nav-maroon.svg';
import hearthNavPink from '../assets/hearth-nav-pink.svg';

interface NavbarProps {
  activeSection: 'builder' | 'presets' | 'saved';
  savedCount: number;
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
  onQuickDownload: () => void;
  onNavigate: (section: 'builder' | 'presets' | 'saved') => void;
}

export function Navbar({
  activeSection,
  savedCount,
  themeMode,
  onToggleTheme,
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
          <img
            src={themeMode === 'dark' ? hearthNavPink : hearthNavMaroon}
            alt=""
            aria-hidden="true"
            className="brand-mark__flame"
          />
          <span className="brand-mark__label">
            <span className="brand-mark__word">
              <span className="brand-mark__hea">hea</span>
              <span className="brand-mark__r">r</span>
              <span>th</span>
            </span>
            <span className="brand-mark__qr">QR</span>
          </span>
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
            onClick={onToggleTheme}
            title={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
            aria-label={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
          >
            {themeMode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`nav-cta ${scrolled ? 'nav-cta--scrolled' : ''}`}
            onClick={onQuickDownload}
            aria-label="Download PNG"
            title="Download PNG"
          >
            <Download size={17} />
            <span className="nav-cta__label">Download PNG</span>
          </button>
        </div>
      </div>
    </header>
  );
}
