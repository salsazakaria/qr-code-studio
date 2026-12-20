import { useCallback, useEffect, useMemo, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Check, ShieldCheck } from 'lucide-react';
import type { ContentFields, ContentMode, QRStyleConfig, SavedQRItem } from './types/qr';
import { DEFAULT_FIELDS, DEFAULT_STYLE, STYLE_PRESETS } from './utils/presets';
import { buildQRPayload, getReadableLabel } from './utils/qrPayload';
import { buildQROptions } from './utils/qrOptions';
import { Navbar } from './components/Navbar';
import { ContentPanel } from './components/ContentPanel';
import { StylePanel } from './components/StylePanel';
import { PreviewStage } from './components/PreviewStage';
import { SavedHistory } from './components/SavedHistory';
import { WelcomeSplash } from './components/WelcomeSplash';

const STORAGE_KEY = 'hearth-qr-saved-v1';
const THEME_KEY = 'hearth-qr-mode';
const WELCOME_KEY = 'hearth-qr-welcomed-v1';

function shouldShowWelcome(): boolean {
  try {
    if (window.location.search.includes('welcome')) return true;
    return localStorage.getItem(WELCOME_KEY) !== '1';
  } catch {
    return false;
  }
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function loadSavedItems(): SavedQRItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [mode, setMode] = useState<ContentMode>('url');
  const [fields, setFields] = useState<ContentFields>(DEFAULT_FIELDS);
  const [style, setStyle] = useState<QRStyleConfig>(DEFAULT_STYLE);
  const [activePresetId, setActivePresetId] = useState<string | null>('hearth-blush');
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => loadInitialTheme());
  const [savedItems, setSavedItems] = useState<SavedQRItem[]>(() => loadSavedItems());
  const [activeSection, setActiveSection] = useState<'builder' | 'presets' | 'saved'>('builder');
  const [toast, setToast] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState<boolean>(() => shouldShowWelcome());

  const handleFinishWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      localStorage.setItem(WELCOME_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const payload = useMemo(() => buildQRPayload(mode, fields), [mode, fields]);

  useEffect(() => {
    document.documentElement.dataset.mode = themeMode;
    try {
      localStorage.setItem(THEME_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', themeMode === 'dark' ? '#000000' : '#FFF5FB');
    }
  }, [themeMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedItems]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleFieldsChange = useCallback((patch: Partial<ContentFields>) => {
    setFields((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleStyleChange = useCallback((patch: Partial<QRStyleConfig>) => {
    setStyle((prev) => ({ ...prev, ...patch }));
    setActivePresetId(null);
  }, []);

  const handleApplyPreset = useCallback((presetId: string) => {
    const preset = STYLE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setStyle((prev) => ({ ...prev, ...preset.style }));
    setActivePresetId(presetId);
    showToast(`Applied ${preset.name} theme`);
  }, [showToast]);

  const handleReset = useCallback(() => {
    setStyle(DEFAULT_STYLE);
    setActivePresetId('hearth-blush');
    showToast('Reset to Hearth Blush');
  }, [showToast]);

  const getFileBaseName = useCallback(() => {
    const slug = getReadableLabel(mode, fields)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 28);
    return `hearth-qr-${slug || 'code'}`;
  }, [mode, fields]);

  const handleDownloadPng = useCallback(async () => {
    try {
      const exporter = new QRCodeStyling(
        buildQROptions(payload, style, style.exportSize, 'canvas')
      );
      await exporter.download({ name: getFileBaseName(), extension: 'png' });
      showToast(`Downloaded ${style.exportSize}px PNG`);
    } catch {
      showToast('Could not generate PNG');
    }
  }, [payload, style, getFileBaseName, showToast]);

  const handleDownloadSvg = useCallback(async () => {
    try {
      const exporter = new QRCodeStyling(
        buildQROptions(payload, style, style.exportSize, 'svg')
      );
      await exporter.download({ name: getFileBaseName(), extension: 'svg' });
      showToast('Downloaded crisp vector SVG');
    } catch {
      showToast('Could not generate SVG');
    }
  }, [payload, style, getFileBaseName, showToast]);

  const handleCopyImage = useCallback(async () => {
    try {
      const exporter = new QRCodeStyling(
        buildQROptions(payload, style, style.exportSize, 'canvas')
      );
      const rawData = await exporter.getRawData('png');
      if (!rawData) {
        showToast('Clipboard copy failed');
        return;
      }
      const blob =
        rawData instanceof Blob
          ? rawData
          : new Blob([new Uint8Array(rawData)], { type: 'image/png' });

      if (navigator.clipboard && 'ClipboardItem' in window) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('Copied PNG to clipboard');
      } else {
        showToast('Clipboard image API unavailable in this browser');
      }
    } catch {
      showToast('Could not copy image to clipboard');
    }
  }, [payload, style, showToast]);

  const handleSaveItem = useCallback(() => {
    const item: SavedQRItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: getReadableLabel(mode, fields),
      mode,
      fields: { ...fields },
      style: { ...style },
      payload,
      createdAt: Date.now(),
    };
    setSavedItems((prev) => [item, ...prev].slice(0, 12));
    showToast('Saved QR design to browser');
  }, [mode, fields, style, payload, showToast]);

  const handleLoadItem = useCallback(
    (item: SavedQRItem) => {
      setMode(item.mode);
      setFields(item.fields);
      setStyle(item.style);
      setActivePresetId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Loaded "${item.label}"`);
    },
    [showToast]
  );

  const handleDeleteItem = useCallback((id: string) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearAll = useCallback(() => {
    setSavedItems([]);
    showToast('Cleared saved history');
  }, [showToast]);

  const handleNavigate = useCallback((section: 'builder' | 'presets' | 'saved') => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="app-shell" id="top">
      {showWelcome && <WelcomeSplash onFinish={handleFinishWelcome} />}
      <Navbar
        activeSection={activeSection}
        savedCount={savedItems.length}
        themeMode={themeMode}
        onToggleTheme={() =>
          setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        onQuickDownload={handleDownloadPng}
        onNavigate={handleNavigate}
      />

      <main className="container">
        <section className="hero-intro">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow__dot" />
              <span>Completely free</span>
            </div>
            <h1 className="hero-title">
              Your home for
              <br />
              crisp <span className="hero-title__accent">QR codes.</span>
            </h1>
            <p className="hero-subtitle">
              Style colors, gradients, and logos with live scan-contrast checks. Export vector SVG or
              high-res PNG — 100% private in your browser.
            </p>
          </div>
        </section>

        <div className="studio-grid">
          <div className="studio-controls">
            <ContentPanel
              mode={mode}
              fields={fields}
              onModeChange={setMode}
              onFieldsChange={handleFieldsChange}
            />

            <StylePanel
              style={style}
              activePresetId={activePresetId}
              onStyleChange={handleStyleChange}
              onApplyPreset={handleApplyPreset}
              onReset={handleReset}
            />
          </div>

          <PreviewStage
            payload={payload}
            style={style}
            themeMode={themeMode}
            onDownloadPng={handleDownloadPng}
            onDownloadSvg={handleDownloadSvg}
            onCopyImage={handleCopyImage}
            onSaveItem={handleSaveItem}
            onReset={handleReset}
          />
        </div>

        <SavedHistory
          items={savedItems}
          onLoad={handleLoadItem}
          onDelete={handleDeleteItem}
          onClearAll={handleClearAll}
        />
      </main>

      <footer className="footer-backdrop">
        <div className="footer-card">
          <div>
            <div className="brand-mark footer-card__title" style={{ fontSize: 18 }}>
              <ShieldCheck size={18} color="currentColor" className="footer-card__icon" />
              <span>100% client-side</span>
            </div>
            <p className="footer-card__note">
              Completely free, completely customizable. Zero trackers, zero uploads. Every QR code is rendered locally in your browser.
            </p>
          </div>

          <div className="footer-links">
            <a
              className="footer-pill"
              href="https://github.com/salsazakaria/qr-code-studio"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z" />
              </svg>
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} color="currentColor" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
