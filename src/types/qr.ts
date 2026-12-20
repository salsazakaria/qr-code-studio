export type ContentMode = 'url' | 'text' | 'wifi' | 'email' | 'vcard' | 'wallet';

export type DotStyle =
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded'
  | 'square';

export type CornerSquareStyle = 'extra-rounded' | 'square' | 'dot';

export type CornerDotStyle = 'dot' | 'square';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type ExportSize = 512 | 1024 | 2048;

export type GradientType = 'linear' | 'radial';

export interface ContentFields {
  url: string;
  text: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: 'WPA' | 'WEP' | 'nopass';
  wifiHidden: boolean;
  emailTo: string;
  emailSubject: string;
  emailBody: string;
  vcardFirstName: string;
  vcardLastName: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardWebsite: string;
  vcardOrg: string;
  walletChain: 'solana' | 'ethereum' | 'raw';
  walletAddress: string;
  walletLabel: string;
}

export interface QRStyleConfig {
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  fgColor: string;
  useGradient: boolean;
  gradientType: GradientType;
  gradientEndColor: string;
  gradientRotation: number;
  customCornerColor: boolean;
  cornerColor: string;
  bgColor: string;
  transparentBg: boolean;
  logoDataUrl: string | null;
  logoPresetId: string | null;
  logoSize: number;
  logoMargin: number;
  hideBackgroundDots: boolean;
  errorCorrection: ErrorCorrectionLevel;
  margin: number;
  exportSize: ExportSize;
}

export interface StylePreset {
  id: string;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
  style: Partial<QRStyleConfig>;
}

export interface SavedQRItem {
  id: string;
  label: string;
  mode: ContentMode;
  fields: ContentFields;
  style: QRStyleConfig;
  payload: string;
  createdAt: number;
}
