import type { SiteAsset } from './types';

export const BADGE_LOGOS = {
  clutchBadge: { height: 500, src: '/logos/badges/clutch-badge.svg', width: 500 },
  designRushBadge: { height: 500, src: '/logos/badges/design-rush-badge.svg', width: 500 },
  goodfirmsBadge: { height: 81, src: '/logos/badges/goodfirms-badge.svg', width: 94 },
  itFirmsBadge: { height: 500, src: '/logos/badges/it-firms-badge.svg', width: 500 },
  softwareWorldBadge: { height: 500, src: '/logos/badges/software-world-badge.svg', width: 500 },
  topDevelopersBadge: { height: 500, src: '/logos/badges/top-developers-badge.svg', width: 500 },
} as const satisfies Record<string, SiteAsset>;
