import { useCallback, useEffect, useMemo, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Check } from 'lucide-react';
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
  const [toast, setToast] = useState<string | null>(null);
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
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} color="currentColor" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
