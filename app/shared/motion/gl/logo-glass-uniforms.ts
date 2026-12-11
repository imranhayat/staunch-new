import { resolveCssColor, type Rgba } from './parse-gradient-color';

/** 0 = drifting domain warp, 1 = directional flow (see `direction`), 2 = swirl around the centre. */
export type LogoGlassMotionMode = 0 | 1 | 2;

type LogoGlassNumbers = {
  ambient: number;
  bend: number;
  brightness: number;
  bumpDist: number;
  bumpStrength: number;
  contour: number;
  contrast: number;
  /** Flow direction in degrees (motionMode 1). */
  direction: number;
  dispersion: number;
  falloff: number;
  ior: number;
  lacunarity: number;
  /** Light direction in degrees. */
  lightAngle: number;
  motionMode: LogoGlassMotionMode;
  noise: number;
  octaves: number;
  persistence: number;
  saturation: number;
  scale: number;
  seed: number;
  shapeContour: number;
  speed: number;
  warp: number;
  warpDepth: number;
};

type LogoGlassColors = {
  /** Dark end of the glass tint. */
  colorA: string;
  /** Light end of the glass tint. */
  colorB: string;
  /** Plate behind the logo. Transparent by default so the logo melts into the page. */
  colorBack: string;
  colorHighlight: string;
  colorShadow: string;
};

/** Every tuning knob of the glass look. All optional on the component; defaults are the source's. */
export type LogoGlassTuning = LogoGlassNumbers & LogoGlassColors;

/** Defaults captured from the source (the About page sticky avatar). Colours use site tokens. */
export const LOGO_GLASS_DEFAULTS: LogoGlassTuning = {
  ambient: 0,
  bend: 0.65,
  brightness: 0.7,
  bumpDist: 10,
  bumpStrength: 0.7,
  contour: 0.05,
  contrast: 3,
  direction: 0,
  dispersion: 0,
  falloff: 2,
  ior: 0.5,
  lacunarity: 1.8,
  lightAngle: 200,
  motionMode: 1,
  noise: 0,
  octaves: 3,
  persistence: 0.65,
  saturation: 1,
  scale: 0.1,
  seed: 27,
  shapeContour: 0.7,
  speed: 0.38,
  warp: 0.5,
  warpDepth: 2,
  colorA: 'var(--color-site-bg-dark)',
  colorB: 'var(--color-site-brand)',
  colorBack: 'transparent',
  colorHighlight: 'var(--color-site-bg-light)',
  // 20% white over black: the source's dark grey, built from tokens.
  colorShadow: 'color-mix(in srgb, var(--color-site-bg-light) 20%, var(--color-site-bg-dark))',
};

export type LogoGlassUniforms = {
  [K in keyof LogoGlassNumbers as `u_${K}`]: number;
} & {
  [K in keyof LogoGlassColors as `u_${K}`]: Rgba;
};

/** Merges partial tuning over the defaults and resolves colours against `host`'s cascade. */
export function resolveLogoGlassUniforms(
  host: Element,
  tuning: Partial<LogoGlassTuning> = {},
): LogoGlassUniforms {
  const t = { ...LOGO_GLASS_DEFAULTS, ...tuning };
  return {
    u_ambient: t.ambient,
    u_bend: t.bend,
    u_brightness: t.brightness,
    u_bumpDist: t.bumpDist,
    u_bumpStrength: t.bumpStrength,
    u_contour: t.contour,
    u_contrast: t.contrast,
    u_direction: t.direction,
    u_dispersion: t.dispersion,
    u_falloff: t.falloff,
    u_ior: t.ior,
    u_lacunarity: t.lacunarity,
    u_lightAngle: t.lightAngle,
    u_motionMode: t.motionMode,
    u_noise: t.noise,
    u_octaves: t.octaves,
    u_persistence: t.persistence,
    u_saturation: t.saturation,
    u_scale: t.scale,
    u_seed: t.seed,
    u_shapeContour: t.shapeContour,
    u_speed: t.speed,
    u_warp: t.warp,
    u_warpDepth: t.warpDepth,
    u_colorA: resolveCssColor(host, t.colorA),
    u_colorB: resolveCssColor(host, t.colorB),
    u_colorBack: resolveCssColor(host, t.colorBack),
    u_colorHighlight: resolveCssColor(host, t.colorHighlight),
    u_colorShadow: resolveCssColor(host, t.colorShadow),
  };
}
