import type { CaseImage } from '@/shared/site/case-study';

const IMAGE_ROOT = '/images/case-studies';

export function caseImage(
  path: string,
  width: number,
  height: number,
  alt: string,
  position?: string,
  viewBox?: string,
): CaseImage {
  return { alt, height, position, src: `${IMAGE_ROOT}/${path}.webp`, viewBox, width };
}

export function caseVideo(slug: string, name: string, label: string, posterPath: string) {
  return {
    label,
    poster: `${IMAGE_ROOT}/${posterPath}.webp`,
    src: `/videos/case-studies/${slug}/${name}.mp4`,
  };
}
