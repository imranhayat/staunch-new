import type { GradientLavaUniforms } from './gradient-lava-renderer';
import { resolveCssColor } from './parse-gradient-color';

export type GradientLavaShape = 'checks' | 'stripes' | 'edge';

/** A CSS colour string (hex, rgb, hsl, `var(--token)`, `currentColor`...) or 3 to 4 floats in 0..1. */
export type GradientLavaColor = string | number[];

const SHAPE_VALUES: Record<GradientLavaShape, number> = { checks: 0, stripes: 1, edge: 2 };

export type GradientLavaLook = {
  color1: GradientLavaColor;
  color2: GradientLavaColor;
  color3: GradientLavaColor;
  scale: number;
  rotation: number;
  proportion: number;
  softness: number;
  distortion: number;
  swirl: number;
  swirlIterations: number;
  shape: GradientLavaShape;
  shapeSize: number;
};

/** Converts the human-scale props into shader uniforms (`proportion / 100`, degrees to radians...). */
export function buildGradientLavaUniforms(
  host: Element,
  look: GradientLavaLook,
): GradientLavaUniforms {
  return {
    u_scale: look.scale,
    u_rotation: (look.rotation * Math.PI) / 180,
    u_color1: resolveCssColor(host, look.color1),
    u_color2: resolveCssColor(host, look.color2),
    u_color3: resolveCssColor(host, look.color3),
    u_proportion: look.proportion / 100,
    u_softness: look.softness / 100,
    u_distortion: look.distortion / 50,
    u_swirl: look.swirl / 100,
    u_swirlIterations: look.swirl === 0 ? 0 : look.swirlIterations,
    u_shape: SHAPE_VALUES[look.shape],
    u_shapeScale: look.shapeSize / 100,
  };
}

/** CSS stand-in used when WebGL is unavailable: a plain linear gradient from the three colours. */
export function gradientLavaFallbackImage(look: GradientLavaLook): string | undefined {
  const toCss = (color: GradientLavaColor): string | null =>
    typeof color === 'string'
      ? color
      : color.length >= 3
        ? `rgb(${color
            .slice(0, 3)
            .map((channel) => Math.round(channel * 255))
            .join(' ')})`
        : null;
  const stops = [look.color1, look.color2, look.color3].map(toCss);
  if (stops.some((stop) => stop === null)) return undefined;
  return `linear-gradient(${look.rotation}deg, ${stops.join(', ')})`;
}
