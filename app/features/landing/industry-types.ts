export interface CaseStudyLogo {
  alt: string;
  className?: string;
  height: number;
  src: string;
  width: number;
}

export interface CaseStudy {
  art?: 'ribbons';
  bgClassName?: string;
  bgHeight: number;
  bgSrc: string;
  bgWidth: number;
  /** Phone-width placement of the art (the default is a full-bleed cover); the colour wash is dropped below `md` when set. */
  mobileBgClassName?: string;
  /** Frosted-glass layer over the photo (backdrop blur plus a mask that fades it out). */
  blurClassName?: string;
  /** Extra classes for the text column (e.g. a width that matches the design's text frame). */
  contentClassName?: string;
  /** `glass` is a translucent pill with white text, `soft` a faint dark pill for light cards; the default is the white button. */
  ctaVariant?: 'glass' | 'primary' | 'soft' | 'white';
  description: string;
  href: string;
  id: string;
  industry: string;
  /** Full CSS gradient for the diagonal colour wash; replaces `overlayClassName` when set. */
  overlayGradient?: string;
  overlayClassName?: string;
  surfaceClassName?: string;
  logo: CaseStudyLogo;
  subtitle: string;
  tagAccentClassName: string;
  tagClassName: string;
  tags: readonly string[];
  title: string;
  tone: 'dark' | 'light';
}

export interface IndustryHeaderContent {
  descriptionClassName?: string;
  glowClassName: string;
  id: string;
  title: string;
}

/** One photo panel of a "Who We Serve" accordion. */
export interface ServePanel {
  alt: string;
  description?: string;
  id: string;
  /** Closed-strip label. */
  label: string;
  photo: { height: number; src: string; width: number };
  title: string;
}
