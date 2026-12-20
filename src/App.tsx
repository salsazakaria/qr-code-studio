import { useCallback, useEffect, useMemo, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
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
import { Footer } from './components/Footer';
import { DownloadBurst } from './components/DownloadBurst';

const STORAGE_KEY = 'hearth-qr-saved-v1';
const THEME_KEY = 'hearth-qr-mode';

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
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [downloadBurst, setDownloadBurst] = useState<'PNG' | 'SVG' | null>(null);

  const handleFinishWelcome = useCallback(() => {
    setShowWelcome(false);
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
    setToast({ id: Date.now(), text: message });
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

  const executeDownloadPng = useCallback(async () => {
    try {
      const exporter = new QRCodeStyling(
        buildQROptions(payload, style, style.exportSize, 'canvas')
      );
      await exporter.download({ name: getFileBaseName(), extension: 'png' });
    } catch {
      showToast('Could not generate PNG');
    }
  }, [payload, style, getFileBaseName, showToast]);

  const executeDownloadSvg = useCallback(async () => {
    try {
      const exporter = new QRCodeStyling(
        buildQROptions(payload, style, style.exportSize, 'svg')
      );
      await exporter.download({ name: getFileBaseName(), extension: 'svg' });
    } catch {
      showToast('Could not generate SVG');
    }
  }, [payload, style, getFileBaseName, showToast]);

  const handleDownloadPng = useCallback(() => {
    if (downloadBurst) return;
    setDownloadBurst('PNG');
  }, [downloadBurst]);

  const handleDownloadSvg = useCallback(() => {
    if (downloadBurst) return;
    setDownloadBurst('SVG');
  }, [downloadBurst]);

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
              Stop paying rent
              <br />
              for a <span className="hero-title__accent">square of dots.</span>
            </h1>
            <p className="hero-subtitle">
              No accounts, no expiring links, no $9.99/mo &ldquo;pro&rdquo; tier. Just custom
              branding, colors, logos, sexy PNG or SVG, &amp; unlimited downloads.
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

      <Footer
        themeMode={themeMode}
        onNavigate={handleNavigate}
        onSelectMode={setMode}
        onReplayWelcome={() => setShowWelcome(true)}
        onToggleTheme={() =>
          setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />

      {downloadBurst && (
        <DownloadBurst
          format={downloadBurst}
          onTriggerDownload={
            downloadBurst === 'PNG' ? executeDownloadPng : executeDownloadSvg
          }
          onComplete={() => setDownloadBurst(null)}
        />
      )}

      {toast && (
        <div className="toast-host" role="status" aria-live="polite">
          <div key={toast.id} className="toast">
            <span className="toast__mascot-wrap" aria-hidden="true">
              <svg
                className="toast__mascot"
                width="16"
                height="20"
                viewBox="0 0 166.608 208.888"
                fill="none"
              >
                <path
                  d="M100.234 0.0527344C101.73 -0.144865 103.568 0.227028 104.893 0.822266C110.527 3.3564 110.234 8.94394 110.614 14.1357C110.856 17.4328 112.048 21.5051 113.139 24.6572C114.254 27.6186 115.591 30.9794 117.218 33.6924C130.698 56.1536 152.363 72.2769 161.327 97.6973C165.623 109.876 167.338 122.227 166.325 135.212C166.179 137.09 165.812 138.971 165.516 140.83C164.678 147.633 162.543 154.059 159.756 160.319C151.615 178.624 136.463 193.25 118.285 201.505C115.021 202.987 111.497 204.199 108.072 205.245C91.7647 210.15 74.366 210.101 58.085 205.105C55.4009 204.274 53.4987 203.686 50.8887 202.526C48.0146 201.267 45.8126 200.382 42.959 198.859C30.5466 192.185 20.0242 182.479 12.3721 170.645C-10.5143 134.935 -0.652976 87.3162 33.7354 62.792C37.9032 60.0191 42.0397 55.9787 47.4189 57.8525C51.7591 59.3643 53.6847 62.7397 53.9346 67.1973C54.1697 71.3911 54.775 75.861 56.6729 79.6934C56.769 76.536 57.2693 72.7825 57.6904 69.6445C60.0974 51.7062 65.5659 34.2036 76.3623 19.501C81.0884 13.0832 86.8792 7.52252 93.4834 3.06055C96.0274 1.37537 97.1955 0.520595 100.234 0.0527344ZM63.2617 116.982C57.3285 116.983 52.5176 127.805 52.5176 141.155C52.5176 154.505 57.3286 165.327 63.2617 165.327C69.1949 165.327 74.0048 154.505 74.0049 141.155C74.0049 127.805 69.1949 116.983 63.2617 116.982ZM103.849 116.982C97.9155 116.983 93.1055 127.806 93.1055 141.155C93.1055 154.505 97.9155 165.326 103.849 165.327C109.782 165.327 114.592 154.505 114.592 141.155C114.592 127.805 109.782 116.982 103.849 116.982Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="toast__text">{toast.text}</span>
          </div>
        </div>
      )}
    </div>
  );
}
