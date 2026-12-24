import type { SiteAsset } from './types';

export const BRAND_LOGOS = {
  caduceus: { height: 798.8, src: '/logos/brand/caduceus.svg', width: 824 },
  staunch: { height: 49.8, src: '/logos/brand/staunch.svg', width: 194 },
  staunchMark: { height: 49.8, src: '/logos/brand/staunch-mark.svg', width: 62 },
  staunchIcon: { height: 16.5, src: '/logos/brand/staunch-icon.svg', width: 16.5 },
  staunchIconDark: { height: 16.5, src: '/logos/brand/staunch-icon-dark.svg', width: 16.5 },
  staunchLogoVector: { height: 372.7, src: '/logos/brand/staunch-logo-vector.svg', width: 469.7 },
  staunchWhite: { height: 49.8, src: '/logos/brand/staunch-white.svg', width: 194 },
} as const satisfies Record<string, SiteAsset>;
