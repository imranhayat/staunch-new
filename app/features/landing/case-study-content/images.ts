import type { CaseImage } from '@/shared/site/case-study';

const IMAGE_ROOT = '/images/case-studies';

/** Pictures wider than 1400px that have an 800px-wide `-800.webp` copy next to them. */
const SMALL_VARIANTS = new Set([
  'backops/hero',
  'backops/overview',
  'bliv/flow-2',
  'bliv/hero',
  'bliv/solution-2',
  'bliv/solution-4',
  'bliv/solution-5',
  'bliv/solution-7',
  'homebldr/feature',
  'instashowing/overview',
  'karpa/hero',
  'karpa/overview',
  'saferhealth/overview',
  'shared/parafrugal-cover',
]);

export function caseImage(
  path: string,
  width: number,
  height: number,
  alt: string,
  position?: string,
  viewBox?: string,
): CaseImage {
  return {
    alt,
    height,
    position,
    smallSrc: SMALL_VARIANTS.has(path) ? `${IMAGE_ROOT}/${path}-800.webp` : undefined,
    src: `${IMAGE_ROOT}/${path}.webp`,
    viewBox,
    width,
  };
}

/** Videos that have a phone-sized `-mobile.mp4` next to them (960px wide, 30 fps). */
const MOBILE_VARIANTS = new Set([
  'backops/hero',
  'bliv/hero',
  'bliv/solution-6',
  'instashowing/hero',
  'karpa/hero',
]);

export function caseVideo(slug: string, name: string, label: string, posterPath: string) {
  const src = `/videos/case-studies/${slug}/${name}.mp4`;

  return {
    label,
    mobileSrc: MOBILE_VARIANTS.has(`${slug}/${name}`)
      ? `/videos/case-studies/${slug}/${name}-mobile.mp4`
      : undefined,
    poster: `${IMAGE_ROOT}/${posterPath}.webp`,
    src,
  };
}
