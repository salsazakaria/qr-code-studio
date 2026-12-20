# QR Code Studio

A fast, 100% client-side QR Code Studio styled in a Phantom-inspired aesthetic (`#F5F2FF` soft lavender canvas, `#3C315B` deep plum ink, `#AB9FF2` / `#E2DFFE` purples, and `#1C1C1C` dark showcase stage). Built as **Day 1** of a daily ship challenge.

## Features

- **6 Smart Content Formats**: Link (URL), Plain Text, Wi-Fi (`WIFI:` URI), Email (`mailto:`), Contact (`vCard 3.0`), and Crypto Wallet (`solana:`, `ethereum:`, or raw address).
- **Phantom-Inspired Visual Presets**: One-click themes (*Phantom Lavender*, *Midnight Ghost*, *Deep Plum*, *Electric Mint*, *Coral Sunset*, *Classic Noir*).
- **Custom Geometry & Gradients**: 6 dot styles, 3 corner frame shapes, linear/radial dot gradients, independent corner eye colors, and transparent background mode.
- **Center Logo Studio**: Upload PNG/SVG/JPG logos locally or pick built-in vector badges, with scale/padding sliders and automatic dot clearing.
- **Live Scan-Readiness Meter**: Real-time WCAG contrast check between foreground and background tones.
- **Instant Exports**: High-resolution PNG (`512px`, `1024px`, `2048px`), crisp vector SVG, Copy PNG to Clipboard, and browser `localStorage` saved history.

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
