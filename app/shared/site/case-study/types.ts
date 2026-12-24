export type CaseImage = {
  alt: string;
  height: number;
  /** CSS object-position, e.g. `50% 40%`. */
  position?: string;
  src: string;
  /** 800px-wide copy of `src` for small screens; the browser picks between the two. */
  smallSrc?: string;
  /** CSS `object-view-box` crop applied before the picture is fitted (Chromium only; others show the whole picture). */
  viewBox?: string;
  width: number;
};

export type CaseVideo = {
  label: string;
  /** Lighter file for phones; omitted when the full one is already small. */
  mobileSrc?: string;
  poster: string;
  src: string;
};

export type CaseChip = { active?: boolean; label: string };

export type CaseStat = {
  caption: string;
  /** Coloured mark right after the number: `+`, `%`, or a word such as `Hours`. */
  accent?: string;
  /** A word is smaller than a sign. */
  accentKind?: 'sign' | 'word';
  /** Plain small word after the number, e.g. `Months`. */
  unit?: string;
  value: string;
};

/** A paragraph's key phrase gets a highlighter background. */
export type CaseCopy = { after?: string; before: string; mark: string };
