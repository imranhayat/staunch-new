export const SITE_URL = 'https://staunch.co';
export const SITE_LOCALE = 'en_US';
export const SITE_EMAIL = 'info@staunch.co';

/** Square mark used as the organisation logo in structured data. */
export const SITE_LOGO_PATH = '/android-chrome-512x512.png';

export const SITE_ADDRESS = {
  addressCountry: 'US',
  addressLocality: 'Austin',
  addressRegion: 'TX',
  postalCode: '78731',
  streetAddress: '5900 Balcones Drive, Suite 100',
} as const;

export const SITE_SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/staunchllc',
  instagram: 'https://www.instagram.com/_staunchglobal/',
  linkedin: 'https://www.linkedin.com/company/staunchglobal/',
  youtube: 'https://www.youtube.com/@staunchglobal',
} as const;

/** `/` becomes the bare origin plus a slash; every other path is appended to the origin. */
export function absoluteUrl(path: string) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
