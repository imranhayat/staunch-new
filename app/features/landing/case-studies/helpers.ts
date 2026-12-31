/** Every case study has its own page on this site; the ones not built yet show a coming soon notice. */
export const CASE_STUDY_PAGE_PATHS = {
  backops: '/case-studies/backops',
  bliv: '/case-studies/bliv',
  fiverr: '/case-studies/fiverr',
  homebldr: '/case-studies/homebldr',
  instashowing: '/case-studies/instashowing',
  karpa: '/case-studies/karpa',
  parafrugal: '/case-studies/parafrugal',
  repairpricer: '/case-studies/repairpricer',
  saferhealth: '/case-studies/saferhealth',
  scholarden: '/case-studies/scholarden',
  sonarrx: '/case-studies/sonarrx',
  sparrowell: '/case-studies/sparrowell',
  stellargre: '/case-studies/stellargre',
  writenow: '/case-studies/writenow',
} as const;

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

/**
 * A card logo drawn in a fixed box sized by its visible artwork, pinned to the card's left edge.
 * The offset classes nudge it onto the shared left edge and centre line.
 */
export function boxedLogo(
  alt: string,
  src: string,
  width: number,
  height: number,
  offsetClassName = '',
) {
  return { alt, className: `max-w-none self-start ${offsetClassName}`.trim(), height, src, width };
}
