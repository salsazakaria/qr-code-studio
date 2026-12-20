import type { Options } from 'qr-code-styling';
import type { QRStyleConfig } from '../types/qr';

export function buildQROptions(
  payload: string,
  style: QRStyleConfig,
  size: number,
  drawType: 'svg' | 'canvas' = 'svg',
  backgroundRound = 0
): Options {
  const dotsGradient = style.useGradient
    ? {
        type: style.gradientType,
        rotation: (style.gradientRotation * Math.PI) / 180,
        colorStops: [
          { offset: 0, color: style.fgColor },
          { offset: 1, color: style.gradientEndColor },
        ],
      }
    : undefined;

  const cornerColor = style.customCornerColor ? style.cornerColor : style.fgColor;

  return {
    type: drawType,
    width: size,
    height: size,
    margin: style.margin,
    data: payload,
    image: style.logoDataUrl || undefined,
    qrOptions: {
      errorCorrectionLevel: style.errorCorrection,
    },
    imageOptions: {
      hideBackgroundDots: style.hideBackgroundDots,
      imageSize: style.logoSize,
      margin: style.logoMargin,
      crossOrigin: 'anonymous',
    },
    dotsOptions: {
      type: style.dotStyle,
      color: style.fgColor,
      gradient: dotsGradient,
    },
    cornersSquareOptions: {
      type: style.cornerSquareStyle,
      color: cornerColor,
      gradient: !style.customCornerColor ? dotsGradient : undefined,
    },
    cornersDotOptions: {
      type: style.cornerDotStyle,
      color: cornerColor,
      gradient: !style.customCornerColor ? dotsGradient : undefined,
    },
    backgroundOptions: {
      color: style.transparentBg ? 'transparent' : style.bgColor,
      round: backgroundRound,
    },
  };
}
