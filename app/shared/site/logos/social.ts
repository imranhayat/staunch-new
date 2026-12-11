import type { SiteAsset } from './types';

export const SOCIAL_LOGOS = {
  facebookWhite: { height: 25, src: '/logos/social/facebook-white.svg', width: 24 },
  instagramWhite: { height: 25, src: '/logos/social/instagram-white.svg', width: 24 },
  linkedinWhite: { height: 25, src: '/logos/social/linkedin-white.svg', width: 24 },
  youtubeWhite: { height: 25, src: '/logos/social/youtube-white.svg', width: 24 },
} as const satisfies Record<string, SiteAsset>;
