export interface CaseStudyLogo {
  alt: string;
  className?: string;
  height: number;
  src: string;
  width: number;
}

export interface CaseStudyStore {
  href: string;
  kind: 'app-store' | 'google-play';
}

export interface CaseStudy {
  art?: 'ribbons';
  bgClassName?: string;
  bgHeight: number;
  bgSrc: string;
  bgWidth: number;
  /** Extra classes for the card itself (e.g. a taller tablet card). */
  className?: string;
  /** Extra classes for the text column (e.g. a width that matches the design's text frame). */
  contentClassName?: string;
  /** Overrides for the bottom fade that sits over the picture below 1024px. */
  fadeClassName?: string;
  /** `glass` is a translucent pill with white text, `soft` a faint dark pill for light cards; the default is the white button. */
  description: string;
  href: string;
  id: string;
  industry: string;
  logo: CaseStudyLogo;
  /** App store buttons under the description, for a mobile app. */
  stores?: readonly CaseStudyStore[];
  subtitle: string;
  tags: readonly string[];
  title: string;
  /** Sets `--case-tint` to the brand's deep tone: the phone card's backdrop and shade. */
  tintClassName: string;
  tone: 'dark' | 'light';
}

/** One photo panel of a "Who We Serve" accordion. */
export interface ServePanel {
  alt: string;
  description?: string;
  id: string;
  /** Closed-strip label. */
  label: string;
  photo: { height: number; src: string; width: number };
  /** Extra classes for the picture (where the crop sits). */
  photoClassName?: string;
  title: string;
}
