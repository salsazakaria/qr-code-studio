import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import {
  Download,
  FileCode2,
  Copy,
  BookmarkPlus,
  RotateCcw,
} from 'lucide-react';
import type { QRStyleConfig } from '../types/qr';
import { buildQROptions } from '../utils/qrOptions';
import { assessScanability } from '../utils/contrast';

interface PreviewStageProps {
  payload: string;
  style: QRStyleConfig;
  stageBackdrop: 'dark' | 'light';
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
  onCopyImage: () => void;
  onSaveItem: () => void;
  onReset: () => void;
}

export function PreviewStage({
  payload,
  style,
  stageBackdrop,
  onDownloadPng,
  onDownloadSvg,
  onCopyImage,
  onSaveItem,
  onReset,
}: PreviewStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const qr = new QRCodeStyling(buildQROptions(payload, style, 280, 'svg'));
    qrRef.current = qr;
    container.innerHTML = '';
    qr.append(container);

    return () => {
      container.innerHTML = '';
      qrRef.current = null;
    };
    // Mount once; subsequent updates use qr.update()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!qrRef.current) return;
    qrRef.current.update(buildQROptions(payload, style, 280, 'svg'));
  }, [payload, style]);

  const scan = assessScanability({
    fgColor: style.fgColor,
    useGradient: style.useGradient,
    gradientEndColor: style.gradientEndColor,
    bgColor: style.bgColor,
    transparentBg: style.transparentBg,
    stageBackdrop,
  });

  return (
    <aside className="stage-sticky" aria-label="Live QR code preview">
      <div className={`stage ${stageBackdrop === 'light' ? 'stage--light' : ''}`}>
        <div className="stage__ribbons" aria-hidden="true">
          <div className="stage__ribbon stage__ribbon--pink" />
          <div className="stage__ribbon stage__ribbon--berry" />
          <div className="stage__ribbon stage__ribbon--peach" />
        </div>

        <div className="stage__content">
          <div className="stage__top">
            <div className="stage-pill" title={scan.hint}>
              <span className={`stage-dot stage-dot--${scan.level}`} />
              <span>{scan.label}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="stage-pill">EC {style.errorCorrection}</span>
              <button
                type="button"
                className="stage-icon-btn"
                onClick={onReset}
                title="Reset style to Hearth Blush"
                aria-label="Reset style"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className="qr-frame">
            <div
              ref={mountRef}
              className={`qr-mount ${style.transparentBg ? 'qr-mount--checker' : ''}`}
              aria-label="Generated QR Code"
            />
          </div>

          <div className="stage__meta">
            <p className="stage__payload" title={payload}>
              {payload.replace(/\s*\n\s*/g, ' · ')}
            </p>
            <p className="stage__hint">{scan.hint}</p>
          </div>

          <div className="stage__actions">
            <button
              type="button"
              className="btn-hearth-primary"
              onClick={onDownloadPng}
            >
              <Download size={18} />
              <span>Download PNG ({style.exportSize}px)</span>
            </button>

            <div className="stage__secondary-row">
              <button
                type="button"
                className="btn-stage-glass"
                onClick={onDownloadSvg}
              >
                <FileCode2 size={15} />
                <span>SVG</span>
              </button>

              <button
                type="button"
                className="btn-stage-glass"
                onClick={onCopyImage}
              >
                <Copy size={15} />
                <span>Copy PNG</span>
              </button>

              <button
                type="button"
                className="btn-stage-glass"
                onClick={onSaveItem}
                title="Save to local history"
                aria-label="Save to local history"
              >
                <BookmarkPlus size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
