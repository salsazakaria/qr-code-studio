# Hearth QR Studio

A fast, 100% client-side QR Code Studio styled in **Hearth Habit's** signature pink aesthetic (`#FFF5FB` soft blush canvas, `#3A1D33` deep berry ink, `#EC9FD2` / `#FFE4F6` Hearth pink accents, `#1B1A1A` dark showcase stage, and `Clash Display` + `Geist` typography). Built as **Day 1** of a daily ship challenge.

## Features

- **6 Smart Content Formats**: Link (URL), Plain Text, Wi-Fi (`WIFI:` URI), Email (`mailto:`), Contact (`vCard 3.0`), and Crypto Wallet (`solana:`, `ethereum:`, or raw address).
- **Hearth Visual Presets**: One-click themes (*Hearth Blush*, *Midnight Hearth*, *Deep Berry*, *Warm Ember*, *Fresh Mint*, *Classic Noir*).
- **Official Hearth Center Logos**: 4 official Hearth flame emblem variants right from Figma plus custom PNG/SVG/JPG upload, scale/padding sliders, and automatic dot clearing.
- **Custom Geometry & Gradients**: 6 dot styles, 3 corner frame shapes, linear/radial dot gradients, independent corner eye colors, and transparent background mode.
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
