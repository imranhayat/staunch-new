import { BOOK_CALL_URL } from '@/shared/site';

export const CASE_STUDY_HREF = BOOK_CALL_URL;

/** Case study write-ups on Behance, keyed by case study id. */
export const BEHANCE_CASE_STUDY_URLS = {
  bliv: 'https://www.behance.net/gallery/244018615/Bliv-Reimagined-TelemedicineHealthCare-Solution',
  instashowing:
    'https://www.behance.net/gallery/209924947/Instashowing-Showing-Bookings-Offers-Platform',
  homebldr: 'https://www.behance.net/gallery/204607147/HomeBldr-Investment-Renovation-Solutions',
  repairpricer:
    'https://www.behance.net/gallery/221270739/Repair-Pricer-Home-Inspection-Cost-Estimations',
  stellargre: 'https://www.behance.net/gallery/213557597/StellarGRE-GRE-Test-Prep-App',
  scholarden: 'https://www.behance.net/gallery/146936019/Scholar-Den-GRE-Prep-Platform',
  fiverr:
    'https://www.behance.net/gallery/191498903/AI-Based-Tweet-to-Blog-Automation-Tool-for-Fiverr',
} as const;

export const AI_TAG_ACCENT = 'bg-site-brand/80';
export const AI_TAG_GLASS = 'bg-site-bg-dark/20 text-fg-inverse';

export function svgLogo(
  alt: string,
  asset: { height: number; src: string; width: number },
  width: number,
) {
  return {
    alt,
    height: Math.round(((width * asset.height) / asset.width) * 10) / 10,
    src: asset.src,
    width,
  };
}
