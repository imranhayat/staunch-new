/** Parse CSS colour strings into RGBA floats (0 to 1) for WebGL uniforms. */

export type Rgba = [number, number, number, number];

const DEFAULT_RGBA: Rgba = [0, 0, 0, 1];
const TRANSPARENT_RGBA: Rgba = [0, 0, 0, 0];

function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}

function parseHex(hex: string): Rgba | null {
  let normalized = hex.replace(/^#/, '');
  if (!/^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(normalized)) return null;
  if (normalized.length <= 4) normalized = [...normalized].map((char) => char + char).join('');
  if (normalized.length === 6) normalized += 'ff';

  return [
    parseInt(normalized.slice(0, 2), 16) / 255,
    parseInt(normalized.slice(2, 4), 16) / 255,
    parseInt(normalized.slice(4, 6), 16) / 255,
    parseInt(normalized.slice(6, 8), 16) / 255,
  ];
}

function parseRgb(value: string): Rgba | null {
  const match = value.match(
    /^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i,
  );
  if (!match) return null;

  return [
    clamp01(parseInt(match[1] ?? '0', 10) / 255),
    clamp01(parseInt(match[2] ?? '0', 10) / 255),
    clamp01(parseInt(match[3] ?? '0', 10) / 255),
    match[4] === undefined ? 1 : clamp01(parseFloat(match[4])),
  ];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hue = h / 360;
  const saturation = s / 100;
  const lightness = l / 100;

  if (saturation === 0) return [lightness, lightness, lightness];

  const q =
    lightness < 0.5
      ? lightness * (1 + saturation)
      : lightness + saturation - lightness * saturation;
  const p = 2 * lightness - q;

  const hueToRgb = (t: number) => {
    let channel = t;
    if (channel < 0) channel += 1;
    if (channel > 1) channel -= 1;
    if (channel < 1 / 6) return p + (q - p) * 6 * channel;
    if (channel < 1 / 2) return q;
    if (channel < 2 / 3) return p + (q - p) * (2 / 3 - channel) * 6;
    return p;
  };

  return [hueToRgb(hue + 1 / 3), hueToRgb(hue), hueToRgb(hue - 1 / 3)];
}

function parseHsl(value: string): Rgba | null {
  const match = value.match(
    /^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i,
  );
  if (!match) return null;

  const [r, g, b] = hslToRgb(
    parseInt(match[1] ?? '0', 10),
    parseInt(match[2] ?? '0', 10),
    parseInt(match[3] ?? '0', 10),
  );
  return [r, g, b, match[4] === undefined ? 1 : clamp01(parseFloat(match[4]))];
}

/** Parses hex, rgb(a), hsl(a) and `transparent` without touching the DOM. Null if not understood. */
function tryParse(value: string): Rgba | null {
  const trimmed = value.trim();
  if (trimmed.toLowerCase() === 'transparent') return TRANSPARENT_RGBA;
  if (trimmed.startsWith('#')) return parseHex(trimmed);
  if (/^rgb/i.test(trimmed)) return parseRgb(trimmed);
  if (/^hsl/i.test(trimmed)) return parseHsl(trimmed);
  return null;
}

/** Synchronous parse of hex, rgb(a), hsl(a) and `transparent`. Anything else returns `fallback`. */
export function parseGradientColor(value: string, fallback: Rgba = DEFAULT_RGBA): Rgba {
  return tryParse(value) ?? fallback;
}

/** As `parseGradientColor`, but also accepts a 3 or 4 number array (0 to 1). */
export function parseGradientColorArray(value: number[] | string, fallback?: Rgba): Rgba {
  if (Array.isArray(value)) {
    if (value.length === 4) return value.map(clamp01) as Rgba;
    if (value.length === 3) return [...value.map(clamp01), 1] as Rgba;
    return fallback ?? DEFAULT_RGBA;
  }
  return parseGradientColor(value, fallback);
}

let probeContext: CanvasRenderingContext2D | null | undefined;

function getProbeContext(): CanvasRenderingContext2D | null {
  if (probeContext === undefined) {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    probeContext = canvas.getContext('2d', { willReadFrequently: true });
  }
  return probeContext;
}

/**
 * Resolves any CSS colour the browser understands (`var(--color-site-brand)`, `currentColor`,
 * named colours, `color-mix()`, oklch...) against `host`'s cascade. Browser only; falls back
 * to `fallback` on the server or when the value is not a valid colour.
 */
function resolveWithDom(host: Element, value: string, fallback: Rgba): Rgba {
  const parent = host.parentElement ?? host;
  const probe = document.createElement('span');
  probe.style.color = value;
  if (probe.style.color === '') return fallback;
  probe.style.display = 'none';
  parent.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  parent.removeChild(probe);

  const direct = tryParse(computed);
  if (direct) return direct;

  const ctx = getProbeContext();
  if (!ctx) return fallback;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = 'black';
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 255] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
}

/** Resolves a colour prop (CSS string or float array) to RGBA floats, using the DOM when needed. */
export function resolveCssColor(
  host: Element,
  value: number[] | string,
  fallback: Rgba = DEFAULT_RGBA,
): Rgba {
  if (Array.isArray(value)) return parseGradientColorArray(value, fallback);
  return tryParse(value) ?? resolveWithDom(host, value, fallback);
}
