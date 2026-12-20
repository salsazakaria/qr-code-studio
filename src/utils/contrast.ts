function parseHex(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return [r, g, b];
  }
  return null;
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return 1;
  const lumA = relativeLuminance(a);
  const lumB = relativeLuminance(b);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface ScanabilityAssessment {
  level: 'excellent' | 'fair' | 'low';
  ratio: number;
  label: string;
  hint: string;
}

export function assessScanability(opts: {
  fgColor: string;
  useGradient: boolean;
  gradientEndColor: string;
  bgColor: string;
  transparentBg: boolean;
  stageBackdrop: 'dark' | 'light';
}): ScanabilityAssessment {
  const effectiveBg = opts.transparentBg
    ? opts.stageBackdrop === 'dark'
      ? '#0E0E0E'
      : '#FDFCFE'
    : opts.bgColor;

  const primaryRatio = getContrastRatio(opts.fgColor, effectiveBg);
  const ratio = opts.useGradient
    ? Math.min(primaryRatio, getContrastRatio(opts.gradientEndColor, effectiveBg))
    : primaryRatio;

  const rounded = Math.round(ratio * 10) / 10;

  if (ratio >= 4.5) {
    return {
      level: 'excellent',
      ratio: rounded,
      label: `Scan-ready · ${rounded}:1`,
      hint: 'High contrast for instant camera recognition',
    };
  }
  if (ratio >= 3.0) {
    return {
      level: 'fair',
      ratio: rounded,
      label: `Moderate · ${rounded}:1`,
      hint: 'Scans in good light; slightly higher contrast recommended',
    };
  }
  return {
    level: 'low',
    ratio: rounded,
    label: `Low contrast · ${rounded}:1`,
    hint: 'May fail to scan — separate dot & background tones',
  };
}
