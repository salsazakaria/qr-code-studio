import type { ContentFields, QRStyleConfig, StylePreset } from '../types/qr';
import hearthPinkDarkUrl from '../assets/hearth-symbol-pink-dark.svg';
import hearthDarkPinkUrl from '../assets/hearth-symbol-dark-pink.svg';
import hearthPinkWhiteUrl from '../assets/hearth-symbol-pink-white.svg';
import hearthBerryBlushUrl from '../assets/hearth-symbol-berry-blush.svg';

export const DEFAULT_FIELDS: ContentFields = {
  url: 'https://hearth.app',
  text: 'Becoming you starts with one small habit.',
  wifiSsid: 'HearthStudio-5G',
  wifiPassword: '',
  wifiEncryption: 'WPA',
  wifiHidden: false,
  emailTo: 'hello@hearth.app',
  emailSubject: 'Hey from Hearth!',
  emailBody: '',
  vcardFirstName: 'Alex',
  vcardLastName: 'Rivera',
  vcardPhone: '+1 555 019 2834',
  vcardEmail: 'alex@hearth.app',
  vcardWebsite: 'https://hearth.app',
  vcardOrg: 'Hearth Habit Lab',
  walletChain: 'solana',
  walletAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  walletLabel: 'Coffee Tip',
};

export const DEFAULT_STYLE: QRStyleConfig = {
  dotStyle: 'rounded',
  cornerSquareStyle: 'extra-rounded',
  cornerDotStyle: 'dot',
  fgColor: '#3A1D33',
  useGradient: false,
  gradientType: 'linear',
  gradientEndColor: '#EC9FD2',
  gradientRotation: 45,
  customCornerColor: true,
  cornerColor: '#D96BB6',
  bgColor: '#FFFFFF',
  transparentBg: false,
  logoDataUrl: hearthPinkDarkUrl,
  logoPresetId: 'hearth-pink',
  logoSize: 0.36,
  logoMargin: 6,
  hideBackgroundDots: true,
  errorCorrection: 'H',
  margin: 14,
  exportSize: 1024,
};

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'hearth-blush',
    name: 'Hearth Blush',
    subtitle: 'Signature berry & pink',
    swatches: ['#3A1D33', '#EC9FD2', '#FFFFFF'],
    style: {
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#3A1D33',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#D96BB6',
      bgColor: '#FFFFFF',
      transparentBg: false,
    },
  },
  {
    id: 'midnight-hearth',
    name: 'Midnight Hearth',
    subtitle: 'Charcoal & soft pink',
    swatches: ['#EC9FD2', '#FFE4F6', '#1B1A1A'],
    style: {
      dotStyle: 'extra-rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#EC9FD2',
      useGradient: true,
      gradientType: 'linear',
      gradientEndColor: '#FFE4F6',
      gradientRotation: 135,
      customCornerColor: true,
      cornerColor: '#FFFDFB',
      bgColor: '#1B1A1A',
      transparentBg: false,
    },
  },
  {
    id: 'deep-berry',
    name: 'Deep Berry',
    subtitle: 'Blush on deep berry',
    swatches: ['#FFE4F6', '#EC9FD2', '#3A1D33'],
    style: {
      dotStyle: 'classy-rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#FFE4F6',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#EC9FD2',
      bgColor: '#3A1D33',
      transparentBg: false,
    },
  },
  {
    id: 'warm-ember',
    name: 'Warm Ember',
    subtitle: 'Berry to rose gradient',
    swatches: ['#3A1D33', '#E06D94', '#FFF5FB'],
    style: {
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#3A1D33',
      useGradient: true,
      gradientType: 'linear',
      gradientEndColor: '#E06D94',
      gradientRotation: 45,
      customCornerColor: true,
      cornerColor: '#603852',
      bgColor: '#FFF5FB',
      transparentBg: false,
    },
  },
  {
    id: 'electric-mint',
    name: 'Fresh Mint',
    subtitle: 'Crisp charcoal & mint',
    swatches: ['#1B1A1A', '#2EC08B', '#FFFFFF'],
    style: {
      dotStyle: 'dots',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      fgColor: '#1B1A1A',
      useGradient: false,
      customCornerColor: true,
      cornerColor: '#2EC08B',
      bgColor: '#FFFFFF',
      transparentBg: false,
    },
  },
  {
    id: 'classic-noir',
    name: 'Classic Noir',
    subtitle: 'Max contrast print',
    swatches: ['#1B1A1A', '#1B1A1A', '#FFFFFF'],
    style: {
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'square',
      fgColor: '#1B1A1A',
      useGradient: false,
      customCornerColor: false,
      cornerColor: '#1B1A1A',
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
  thumbTone?: 'dark' | 'pink' | 'blush' | 'light';
}

export const BUILTIN_LOGOS: BuiltinLogo[] = [
  {
    id: 'hearth-pink',
    label: 'Hearth Pink',
    dataUrl: hearthPinkDarkUrl,
    thumbTone: 'dark',
  },
  {
    id: 'hearth-berry',
    label: 'Hearth Berry',
    dataUrl: hearthBerryBlushUrl,
    thumbTone: 'blush',
  },
  {
    id: 'hearth-dark',
    label: 'Hearth Dark',
    dataUrl: hearthDarkPinkUrl,
    thumbTone: 'pink',
  },
  {
    id: 'hearth-light',
    label: 'Hearth Light',
    dataUrl: hearthPinkWhiteUrl,
    thumbTone: 'light',
  },
  {
    id: 'link',
    label: 'Link',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#3A1D33"/>
        <path d="M42 54a10 10 0 0 0 14.14 0l8.49-8.49a10 10 0 0 0-14.14-14.14l-4.24 4.24" stroke="#EC9FD2" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M54 42a10 10 0 0 0-14.14 0l-8.49 8.49a10 10 0 0 0 14.14 14.14l4.24-4.24" stroke="#FFE4F6" stroke-width="7" stroke-linecap="round" fill="none"/>
      </svg>
    `),
    thumbTone: 'light',
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    dataUrl: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <rect width="96" height="96" rx="28" fill="#2EC08B"/>
        <path d="M22 41c14.4-14.4 37.6-14.4 52 0" stroke="#FFFDFB" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M32 53c8.8-8.8 23.2-8.8 32 0" stroke="#FFFDFB" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="48" cy="66" r="5.5" fill="#FFFDFB"/>
      </svg>
    `),
    thumbTone: 'light',
  },
];
