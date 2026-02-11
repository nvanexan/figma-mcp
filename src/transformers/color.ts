/**
 * Convert Figma RGBA (0-1 floats) to CSS color values.
 */

export interface FigmaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface FigmaPaint {
  type: string;
  visible?: boolean;
  opacity?: number;
  color?: FigmaColor;
  gradientStops?: Array<{position: number; color: FigmaColor}>;
  gradientHandlePositions?: Array<{x: number; y: number}>;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value * 255)));
}

function toHex(n: number): string {
  return clamp(n).toString(16).padStart(2, '0');
}

/**
 * Convert Figma RGBA to CSS hex or rgba() string.
 */
export function colorToCSS(color: FigmaColor, opacity?: number): string {
  const effectiveAlpha = color.a * (opacity ?? 1);
  if (effectiveAlpha < 1) {
    return `rgba(${clamp(color.r)}, ${clamp(color.g)}, ${clamp(color.b)}, ${Number(effectiveAlpha.toFixed(2))})`;
  }
  return `#${toHex(color.r)}${toHex(color.g)}${toHex(color.b)}`;
}

/**
 * Convert a gradient stop to CSS color string.
 */
function gradientStopToCSS(stop: {position: number; color: FigmaColor}): string {
  const color = colorToCSS(stop.color);
  return `${color} ${Math.round(stop.position * 100)}%`;
}

/**
 * Convert Figma fills array to CSS background value.
 * Returns the first visible fill as CSS.
 */
export function fillsToCSS(fills: FigmaPaint[]): string | undefined {
  for (const fill of fills) {
    if (fill.visible === false) continue;

    if (fill.type === 'SOLID' && fill.color) {
      return colorToCSS(fill.color, fill.opacity);
    }

    if (fill.type === 'GRADIENT_LINEAR' && fill.gradientStops?.length) {
      const stops = fill.gradientStops.map(gradientStopToCSS).join(', ');
      return `linear-gradient(${stops})`;
    }
  }

  return undefined;
}
