import type { ContentFields, QRStyleConfig, StylePreset } from '../types/qr';

export const DEFAULT_FIELDS: ContentFields = {
  url: 'https://phantom.com',
  text: 'Ship something tiny every day.',
  wifiSsid: 'PhantomStudio-5G',
  wifiPassword: '',
  wifiEncryption: 'WPA',
  wifiHidden: false,
  emailTo: 'hello@qrstudio.app',
  emailSubject: 'Hey there!',
  emailBody: '',
  vcardFirstName: 'Alex',
  vcardLastName: 'Rivera',
  vcardPhone: '+1 555 019 2834',
  vcardEmail: 'alex@studio.dev',
  vcardWebsite: 'https://phantom.com',
  vcardOrg: 'Daily Ship Lab',
  walletChain: 'solana',
  walletAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  walletLabel: 'Coffee Tip',
};

export const DEFAULT_STYLE: QRStyleConfig = {
  dotStyle: 'rounded',
  cornerSquareStyle: 'extra-rounded',
  cornerDotStyle: 'dot',
  fgColor: '#3C315B',
  useGradient: false,
  gradientType: 'linear',
  gradientEndColor: '#AB9FF2',
  gradientRotation: 45,
  customCornerColor: true,
  cornerColor: '#7B69E8',
  bgColor: '#FDFCFE',
  transparentBg: false,
  logoDataUrl: null,
  logoPresetId: null,
  logoSize: 0.34,
  logoMargin: 6,
  hideBackgroundDots: true,
  errorCorrection: 'Q',
  margin: 14,
  exportSize: 1024,
};

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'phantom-lavender',
    name: 'Phantom Lavender',
    subtitle: 'Signature plum & iris',
    swatches: ['#3C315B', '#7B69E8', '#FDFCFE'],
    style: {
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#3C315B',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#7B69E8',
      bgColor: '#FDFCFE',
      transparentBg: false,
    },
  },
  {
    id: 'midnight-ghost',
    name: 'Midnight Ghost',
    subtitle: 'Charcoal & soft lilac',
    swatches: ['#AB9FF2', '#E2DFFE', '#1C1C1C'],
    style: {
      dotStyle: 'extra-rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#AB9FF2',
      useGradient: true,
      gradientType: 'linear',
      gradientEndColor: '#E2DFFE',
      gradientRotation: 135,
      customCornerColor: true,
      cornerColor: '#FFFDF8',
      bgColor: '#1C1C1C',
      transparentBg: false,
    },
  },
  {
    id: 'deep-plum',
    name: 'Deep Plum',
    subtitle: 'Warm cream on plum',
    swatches: ['#FFFDF8', '#AB9FF2', '#3C315B'],
    style: {
      dotStyle: 'classy-rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#FFFDF8',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#AB9FF2',
      bgColor: '#3C315B',
      transparentBg: false,
    },
  },
  {
    id: 'electric-mint',
    name: 'Electric Mint',
    subtitle: 'Crisp noir & emerald',
    swatches: ['#1C1C1C', '#2EC08B', '#FDFCFE'],
    style: {
      dotStyle: 'dots',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#1C1C1C',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#2EC08B',
      bgColor: '#FDFCFE',
      transparentBg: false,
    },
  },
  {
    id: 'coral-sunset',
    name: 'Coral Sunset',
    subtitle: 'Plum to coral gradient',
    swatches: ['#3C315B', '#FF7243', '#FFFDF8'],
    style: {
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#3C315B',
      useGradient: true,
      gradientType: 'linear',
      gradientEndColor: '#FF7243',
      gradientRotation: 45,
      customCornerColor: true,
      cornerColor: '#3C315B',
      bgColor: '#FFFDF8',
      transparentBg: false,
    },
  },
  {
    id: 'classic-noir',
    name: 'Classic Noir',
    subtitle: 'Max contrast print',
    swatches: ['#1C1C1C', '#1C1C1C', '#FFFFFF'],
    style: {
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'square',
      fgColor: '#1C1C1C',
      useGradient: false,
      customCornerColor: false,
      cornerColor: '#1C1C1C',
      bgColor: '#FFFFFF',
      transparentBg: false,
    },
  },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export interface BuiltinLogo {
  id: string;
  label: string;
  dataUrl: string;
}

export const BUILTIN_LOGOS: BuiltinLogo[] = [
  {
    id: 'ghost',
    label: 'Ghost',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#AB9FF2"/>
        <path d="M48 22C34 22 24 33 24 47v21c0 3.5 3.6 5.6 6.6 3.7l5.2-3.4c1.6-1 3.7-1 5.3 0l4.3 2.8c1.6 1 3.6 1 5.2 0l4.3-2.8c1.6-1 3.7-1 5.3 0l5.2 3.4c3 1.9 6.6-.2 6.6-3.7V47c0-14-10-25-24-25z" fill="#FFFDF8"/>
        <ellipse cx="41" cy="46" rx="3.8" ry="5.5" fill="#3C315B"/>
        <ellipse cx="55" cy="46" rx="3.8" ry="5.5" fill="#3C315B"/>
      </svg>
    `),
  },
  {
    id: 'spark',
    label: 'Spark',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#3C315B"/>
        <path d="M48 18l6.8 23.2L78 48l-23.2 6.8L48 78l-6.8-23.2L18 48l23.2-6.8L48 18z" fill="#E2DFFE"/>
      </svg>
    `),
  },
  {
    id: 'link',
    label: 'Link',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#4A87F2"/>
        <path d="M42 54a10 10 0 0 0 14.14 0l8.49-8.49a10 10 0 0 0-14.14-14.14l-4.24 4.24" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M54 42a10 10 0 0 0-14.14 0l-8.49 8.49a10 10 0 0 0 14.14 14.14l4.24-4.24" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round" fill="none"/>
      </svg>
    `),
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#2EC08B"/>
        <path d="M22 41c14.4-14.4 37.6-14.4 52 0" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M32 53c8.8-8.8 23.2-8.8 32 0" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="48" cy="66" r="5.5" fill="#FFFDF8"/>
      </svg>
    `),
  },
  {
    id: 'wallet',
    label: 'Wallet',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#1C1C1C"/>
        <rect x="22" y="28" width="52" height="40" rx="10" stroke="#AB9FF2" stroke-width="6" fill="none"/>
        <rect x="52" y="42" width="22" height="12" rx="6" fill="#AB9FF2"/>
        <circle cx="59" cy="48" r="2.6" fill="#1C1C1C"/>
      </svg>
    `),
  },
];
