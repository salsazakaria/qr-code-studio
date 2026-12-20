import { useRef, useState } from 'react';
import { Palette, Shapes, ImagePlus, Sliders, Upload, X, Sparkles } from 'lucide-react';
import type {
  CornerDotStyle,
  CornerSquareStyle,
  DotStyle,
  ErrorCorrectionLevel,
  ExportSize,
  QRStyleConfig,
} from '../types/qr';
import { BUILTIN_LOGOS, STYLE_PRESETS } from '../utils/presets';
import { useScrollPeek } from '../hooks/useScrollPeek';

interface StylePanelProps {
  style: QRStyleConfig;
  activePresetId: string | null;
  onStyleChange: (patch: Partial<QRStyleConfig>) => void;
  onApplyPreset: (presetId: string) => void;
  onReset: () => void;
}

type StyleTab = 'themes' | 'colors' | 'logo' | 'export';

const DOT_STYLES: { id: DotStyle; label: string }[] = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'extra-rounded', label: 'Soft Pill' },
  { id: 'dots', label: 'Dots' },
  { id: 'classy', label: 'Classy' },
  { id: 'classy-rounded', label: 'Classy Soft' },
  { id: 'square', label: 'Square' },
];

const CORNER_SQUARE_STYLES: { id: CornerSquareStyle; label: string }[] = [
  { id: 'extra-rounded', label: 'Rounded' },
  { id: 'dot', label: 'Circle' },
  { id: 'square', label: 'Sharp' },
];

const CORNER_DOT_STYLES: { id: CornerDotStyle; label: string }[] = [
  { id: 'dot', label: 'Dot' },
  { id: 'square', label: 'Square' },
];

const EC_LEVELS: { id: ErrorCorrectionLevel; label: string; pct: string }[] = [
  { id: 'L', label: 'Low', pct: '7%' },
  { id: 'M', label: 'Medium', pct: '15%' },
  { id: 'Q', label: 'Quartile', pct: '25%' },
  { id: 'H', label: 'High', pct: '30%' },
];

const EXPORT_SIZES: ExportSize[] = [512, 1024, 2048];

export function StylePanel({
  style,
  activePresetId,
  onStyleChange,
  onApplyPreset,
  onReset,
}: StylePanelProps) {
  const [tab, setTab] = useState<StyleTab>('themes');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { barRef, peeking } = useScrollPeek();

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onStyleChange({
          logoDataUrl: reader.result,
          logoPresetId: null,
          errorCorrection: 'H',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="card" id="presets">
      <div className="card__header">
        <h2 className="card__title">2. Style & Branding</h2>
        <button
          type="button"
          className="btn-text-reset"
          onClick={onReset}
          title="Reset style and branding to defaults"
        >
          Clear
        </button>
      </div>

      <div
        ref={barRef}
        className={`pill-bar ${peeking ? 'pill-bar--peeking' : ''}`}
        role="tablist"
        aria-label="Customization panels"
      >
        <div className="pill-bar__track">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'themes'}
            className={`pill-tab ${tab === 'themes' ? 'pill-tab--active' : ''}`}
            onClick={() => setTab('themes')}
          >
            <Shapes size={15} />
            <span>Themes & Shape</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'colors'}
            className={`pill-tab ${tab === 'colors' ? 'pill-tab--active' : ''}`}
            onClick={() => setTab('colors')}
          >
            <Palette size={15} />
            <span>Colors</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'logo'}
            className={`pill-tab ${tab === 'logo' ? 'pill-tab--active' : ''}`}
            onClick={() => setTab('logo')}
          >
            <ImagePlus size={15} />
            <span>Logo</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'export'}
            className={`pill-tab ${tab === 'export' ? 'pill-tab--active' : ''}`}
            onClick={() => setTab('export')}
          >
            <Sliders size={15} />
            <span>Precision</span>
          </button>
        </div>
      </div>

      {tab === 'themes' && (
        <div className="stack-md">
          <div>
            <div className="field__label" style={{ marginBottom: 10 }}>
              <span>Quick Presets</span>
              <span className="field__hint">One-click palette</span>
            </div>
            <div className="preset-grid">
              {STYLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset-card ${
                    activePresetId === preset.id ? 'preset-card--active' : ''
                  }`}
                  onClick={() => onApplyPreset(preset.id)}
                >
                  <div className="preset-swatches">
                    {preset.swatches.map((hex, idx) => (
                      <span
                        key={idx}
                        className="preset-swatch"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <div>
                    <div className="preset-card__name">{preset.name}</div>
                    <div className="preset-card__sub">{preset.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field__label">Dot geometry</span>
            <div className="chip-group">
              {DOT_STYLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip ${style.dotStyle === item.id ? 'chip--soft-active' : ''}`}
                  onClick={() => onStyleChange({ dotStyle: item.id })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field-grid">
            <div className="field">
              <span className="field__label">Corner frame</span>
              <div className="chip-group">
                {CORNER_SQUARE_STYLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`chip ${
                      style.cornerSquareStyle === item.id ? 'chip--soft-active' : ''
                    }`}
                    onClick={() => onStyleChange({ cornerSquareStyle: item.id })}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <span className="field__label">Corner center</span>
              <div className="chip-group">
                {CORNER_DOT_STYLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`chip ${style.cornerDotStyle === item.id ? 'chip--soft-active' : ''}`}
                    onClick={() => onStyleChange({ cornerDotStyle: item.id })}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'colors' && (
        <div className="stack-md">
          <div className="field-grid">
            <div className="field">
              <span className="field__label">
                {style.useGradient ? 'Gradient start' : 'Dots color'}
              </span>
              <div className="color-control">
                <input
                  type="color"
                  className="color-swatch-input"
                  value={style.fgColor}
                  onChange={(e) => onStyleChange({ fgColor: e.target.value })}
                  aria-label="Foreground color"
                />
                <input
                  type="text"
                  className="color-hex-input"
                  value={style.fgColor}
                  onChange={(e) => onStyleChange({ fgColor: e.target.value })}
                  maxLength={7}
                />
              </div>
            </div>

            <div className="field">
              <span className="field__label">Background</span>
              <div className="color-control" style={{ opacity: style.transparentBg ? 0.5 : 1 }}>
                <input
                  type="color"
                  className="color-swatch-input"
                  value={style.bgColor}
                  disabled={style.transparentBg}
                  onChange={(e) => onStyleChange({ bgColor: e.target.value })}
                  aria-label="Background color"
                />
                <input
                  type="text"
                  className="color-hex-input"
                  value={style.transparentBg ? 'NONE' : style.bgColor}
                  disabled={style.transparentBg}
                  onChange={(e) => onStyleChange({ bgColor: e.target.value })}
                  maxLength={7}
                />
              </div>
            </div>
          </div>

          <div
            className="toggle-row toggle-row--clickable"
            onClick={() => onStyleChange({ useGradient: !style.useGradient })}
          >
            <div>
              <div className="toggle-row__title">Gradient dots</div>
              <div className="toggle-row__desc">Blend two colors across the QR matrix</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={style.useGradient}
              className={`switch ${style.useGradient ? 'switch--on' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onStyleChange({ useGradient: !style.useGradient });
              }}
            >
              <span className="switch__thumb" />
            </button>
          </div>

          {style.useGradient && (
            <div className="field-grid">
              <div className="field">
                <span className="field__label">Gradient end</span>
                <div className="color-control">
                  <input
                    type="color"
                    className="color-swatch-input"
                    value={style.gradientEndColor}
                    onChange={(e) => onStyleChange({ gradientEndColor: e.target.value })}
                    aria-label="Gradient end color"
                  />
                  <input
                    type="text"
                    className="color-hex-input"
                    value={style.gradientEndColor}
                    onChange={(e) => onStyleChange({ gradientEndColor: e.target.value })}
                    maxLength={7}
                  />
                </div>
              </div>

              <div className="field">
                <span className="field__label">
                  Angle
                  <span className="field__hint">{style.gradientRotation}°</span>
                </span>
                <div className="chip-group" style={{ marginBottom: 6 }}>
                  <button
                    type="button"
                    className={`chip ${style.gradientType === 'linear' ? 'chip--active' : ''}`}
                    onClick={() => onStyleChange({ gradientType: 'linear' })}
                  >
                    Linear
                  </button>
                  <button
                    type="button"
                    className={`chip ${style.gradientType === 'radial' ? 'chip--active' : ''}`}
                    onClick={() => onStyleChange({ gradientType: 'radial' })}
                  >
                    Radial
                  </button>
                </div>
                {style.gradientType === 'linear' && (
                  <input
                    type="range"
                    min={0}
                    max={360}
                    step={15}
                    className="range-input"
                    value={style.gradientRotation}
                    onChange={(e) =>
                      onStyleChange({ gradientRotation: Number(e.target.value) })
                    }
                  />
                )}
              </div>
            </div>
          )}

          <div
            className="toggle-row toggle-row--clickable"
            onClick={() => onStyleChange({ customCornerColor: !style.customCornerColor })}
          >
            <div>
              <div className="toggle-row__title">Custom corner accent</div>
              <div className="toggle-row__desc">Highlight the three finder eyes independently</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={style.customCornerColor}
              className={`switch ${style.customCornerColor ? 'switch--on' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onStyleChange({ customCornerColor: !style.customCornerColor });
              }}
            >
              <span className="switch__thumb" />
            </button>
          </div>

          {style.customCornerColor && (
            <div className="field">
              <span className="field__label">Corner eye color</span>
              <div className="color-control">
                <input
                  type="color"
                  className="color-swatch-input"
                  value={style.cornerColor}
                  onChange={(e) => onStyleChange({ cornerColor: e.target.value })}
                  aria-label="Corner accent color"
                />
                <input
                  type="text"
                  className="color-hex-input"
                  value={style.cornerColor}
                  onChange={(e) => onStyleChange({ cornerColor: e.target.value })}
                  maxLength={7}
                />
              </div>
            </div>
          )}

          <div
            className="toggle-row toggle-row--clickable"
            onClick={() => onStyleChange({ transparentBg: !style.transparentBg })}
          >
            <div>
              <div className="toggle-row__title">Transparent background</div>
              <div className="toggle-row__desc">Great for stickers, decks, and dark overlays</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={style.transparentBg}
              className={`switch ${style.transparentBg ? 'switch--on' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onStyleChange({ transparentBg: !style.transparentBg });
              }}
            >
              <span className="switch__thumb" />
            </button>
          </div>
        </div>
      )}

      {tab === 'logo' && (
        <div className="stack-md">
          <div className="dropzone">
            <div className="dropzone__info">
              <div className="dropzone__preview">
                {style.logoDataUrl ? (
                  <img src={style.logoDataUrl} alt="Selected logo" />
                ) : (
                  <Sparkles size={20} color="#D96BB6" />
                )}
              </div>
              <div className="dropzone__text">
                <div className="toggle-row__title">
                  {style.logoDataUrl ? 'Center logo active' : 'Upload custom logo'}
                </div>
                <div className="toggle-row__desc">PNG, SVG, JPG or WebP — stays 100% local</div>
              </div>
            </div>

            <div className="dropzone__actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                className="btn-subtle dropzone__upload-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                <span>Upload</span>
              </button>
              {style.logoDataUrl && (
                <button
                  type="button"
                  className="btn-subtle"
                  onClick={() => onStyleChange({ logoDataUrl: null, logoPresetId: null })}
                  title="Remove logo"
                  aria-label="Remove logo"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="field">
            <span className="field__label">Quick built-in icons</span>
            <div className="builtin-logos">
              <button
                type="button"
                className={`logo-chip ${!style.logoDataUrl ? 'logo-chip--active' : ''}`}
                onClick={() => onStyleChange({ logoDataUrl: null, logoPresetId: null })}
              >
                None
              </button>
              {BUILTIN_LOGOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`logo-chip ${
                    style.logoPresetId === item.id ? 'logo-chip--active' : ''
                  }`}
                  onClick={() =>
                    onStyleChange({
                      logoDataUrl: item.dataUrl,
                      logoPresetId: item.id,
                      errorCorrection: 'H',
                    })
                  }
                >
                  <span
                    className={`logo-chip__thumb ${
                      item.thumbTone ? `logo-chip__thumb--${item.thumbTone}` : ''
                    }`}
                  >
                    <img src={item.dataUrl} alt="" />
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {style.logoDataUrl && (
            <>
              <div className="field-grid">
                <label className="field">
                  <span className="field__label">
                    Logo scale
                    <span className="field__hint">{Math.round(style.logoSize * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0.18}
                    max={0.44}
                    step={0.02}
                    className="range-input"
                    value={style.logoSize}
                    onChange={(e) => onStyleChange({ logoSize: Number(e.target.value) })}
                  />
                </label>

                <label className="field">
                  <span className="field__label">
                    Logo padding
                    <span className="field__hint">{style.logoMargin}px</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={18}
                    step={1}
                    className="range-input"
                    value={style.logoMargin}
                    onChange={(e) => onStyleChange({ logoMargin: Number(e.target.value) })}
                  />
                </label>
              </div>

              <div
                className="toggle-row toggle-row--clickable"
                onClick={() =>
                  onStyleChange({ hideBackgroundDots: !style.hideBackgroundDots })
                }
              >
                <div>
                  <div className="toggle-row__title">Clear dots behind logo</div>
                  <div className="toggle-row__desc">Keeps logo edges crisp and boosts scan speed</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={style.hideBackgroundDots}
                  className={`switch ${style.hideBackgroundDots ? 'switch--on' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onStyleChange({ hideBackgroundDots: !style.hideBackgroundDots });
                  }}
                >
                  <span className="switch__thumb" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'export' && (
        <div className="stack-md">
          {style.logoDataUrl && style.errorCorrection !== 'H' && (
            <div className="info-banner">
              <span>Tip: High (30%) error correction is recommended when embedding a logo.</span>
              <button
                type="button"
                className="saved-btn-load"
                onClick={() => onStyleChange({ errorCorrection: 'H' })}
              >
                Set High
              </button>
            </div>
          )}

          <div className="field">
            <span className="field__label">Error correction level</span>
            <div className="chip-group">
              {EC_LEVELS.map((ec) => (
                <button
                  key={ec.id}
                  type="button"
                  className={`chip ${style.errorCorrection === ec.id ? 'chip--active' : ''}`}
                  onClick={() => onStyleChange({ errorCorrection: ec.id })}
                >
                  {ec.id} · {ec.label} ({ec.pct})
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span className="field__label">
              Quiet zone margin
              <span className="field__hint">{style.margin}px</span>
            </span>
            <input
              type="range"
              min={0}
              max={36}
              step={2}
              className="range-input"
              value={style.margin}
              onChange={(e) => onStyleChange({ margin: Number(e.target.value) })}
            />
          </label>

          <div className="field">
            <span className="field__label">PNG export resolution</span>
            <div className="chip-group">
              {EXPORT_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`chip ${style.exportSize === sz ? 'chip--active' : ''}`}
                  onClick={() => onStyleChange({ exportSize: sz })}
                >
                  {sz} × {sz} px
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
