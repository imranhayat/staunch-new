/**
 * From tablet up, the hero picture of these case studies is drawn smaller toward the bottom right and fades into the
 * header's own colours, so the text on the left never meets it. Class names are written out in full for Tailwind.
 */
const FADE =
  'sm:mask-[linear-gradient(90deg,transparent,black_22%),linear-gradient(transparent,black_22%)] sm:max-lg:mask-[linear-gradient(90deg,transparent,black_22%),linear-gradient(transparent,black_22%)] sm:mask-intersect sm:max-lg:mask-intersect sm:origin-bottom-right';

/** BackOps: the whole picture, roof included, anchored to the bottom; it fades only on its left edge. */
export const HERO_PICTURE_BACKOPS =
  'lg:top-auto lg:h-auto max-sm:mask-none sm:mask-[linear-gradient(90deg,transparent,black_22%)] sm:max-lg:mask-[linear-gradient(90deg,transparent,black_22%)] sm:origin-bottom-right sm:scale-80 lg:scale-75';
export const HERO_PICTURE_BLIV = `${FADE} sm:scale-78`;
export const HERO_PICTURE_HOMEBLDR = `${FADE} sm:scale-84`;
export const HERO_PICTURE_SAFERHEALTH = `${FADE} sm:scale-78`;

/** Instashowing only shrinks on a small desktop, where the house would meet the paragraph. */
export const HERO_PICTURE_INSTASHOWING =
  'lg:max-xl:origin-bottom-right lg:max-xl:scale-84 lg:max-xl:mask-[linear-gradient(90deg,transparent,black_22%),linear-gradient(transparent,black_22%)] lg:max-xl:mask-intersect';

/** Header backgrounds: the picture's own colour at every width, so the dark copy stays readable in dark mode too. */
export const HERO_WASH_BACKOPS =
  'bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-info-550)_55%,var(--color-white)),color-mix(in_srgb,var(--color-danger-400)_10%,var(--color-white)))]';
export const HERO_WASH_BLIV =
  'bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-info-500)_60%,var(--color-white)),color-mix(in_srgb,var(--color-info-500)_25%,var(--color-white)))]';
export const HERO_WASH_HOMEBLDR =
  'bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-warning-250)_45%,var(--color-white)),color-mix(in_srgb,var(--color-warning-900)_40%,var(--color-white)))]';
export const HERO_WASH_SAFERHEALTH =
  'sm:bg-[color-mix(in_srgb,var(--color-black)_95%,var(--color-white))]';
export const HERO_WASH_INSTASHOWING =
  'bg-[linear-gradient(color-mix(in_srgb,var(--color-info-400)_25%,var(--color-white)),color-mix(in_srgb,var(--color-info-400)_25%,var(--color-white)))]';

/** Karpa on tablet: the header takes the picture's blue and the picture fades into it, as on phones. */
export const HERO_WASH_KARPA_TABLET =
  'sm:max-lg:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-info-400)_12%,var(--color-white)),color-mix(in_srgb,var(--color-info-400)_50%,var(--color-white)))]';
export const HERO_PICTURE_KARPA_TABLET = 'sm:max-lg:mask-[linear-gradient(transparent,black_34%)]';
