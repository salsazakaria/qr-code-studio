# Hearth QR

**Live site:** [https://hearth-qr.vercel.app](https://hearth-qr.vercel.app/)

> **Stop paying rent for a square of dots.**  
> No accounts, no expiring links, no \$9.99/mo "pro" tier. Just custom branding, colors, logos, sexy PNG or SVG, & unlimited downloads — 100% client-side in your browser.

## Features

- **6 Smart Content Formats**: Link (URL), Plain Text, Wi-Fi (`WIFI:` URI), Email (`mailto:`), Contact (`vCard 3.0`), and Crypto Wallet (`solana:`, `ethereum:`, or raw address).
- **Hearth Themes & Light/Dark Mode**: Soft pink light mode and OLED dark mode, plus 6 one-click presets (*Hearth Blush*, *Midnight Hearth*, *Deep Berry*, *Warm Ember*, *Fresh Mint*, *Classic Noir*).
- **Center Logo Studio**: Built-in Hearth flame emblems + custom local PNG/SVG/JPG/WebP upload, scale/padding sliders, and automatic dot clearing.
- **Custom Geometry & Gradients**: 6 dot styles, 3 corner frame shapes, linear/radial dot gradients, independent corner eye colors, and transparent background mode.
- **Live Scan-Readiness Meter**: Real-time WCAG contrast check between foreground and background tones.
- **Instant Exports & Local History**: High-resolution PNG (`512px`, `1024px`, `2048px`), crisp vector SVG, Copy PNG to Clipboard, and browser `localStorage` saved QRs.

## Tech Stack

- React 19 + TypeScript + Vite
- `qr-code-styling`
- `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
