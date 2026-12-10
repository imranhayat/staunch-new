export type FeaturedLogo = 'payoneer' | 'yahoo';

export interface FeaturedHover {
  /** Logo shown only while the card is hovered or focused. */
  logo?: FeaturedLogo;
  logoClassName?: string;
  play: 'brand' | 'cool' | 'warm';
  quote: string;
  size: 'lg' | 'sm';
}

export interface FeaturedItem {
  alt: string;
  height: number;
  hover: FeaturedHover;
  id: string;
  /** Logo that is part of the resting card. */
  logo?: FeaturedLogo;
  logoClassName?: string;
  /** Resting-state decoration: flat black tint or a bottom scrim. */
  rest?: 'scrim' | 'tint';
  src: string;
  width: number;
}

export const FEATURED_TITLE = 'Featured in';

export const FEATURED_FORBES: FeaturedItem = {
  alt: 'Forbes',
  height: 1920,
  hover: {
    play: 'cool',
    quote:
      'Our CEO, Sohail Aslam, shares why scalable technology and compliant workflows matter as GLP-1 providers navigate regulatory change.',
    size: 'lg',
  },
  id: 'forbes',
  src: '/images/landing/featured-forbes.webp',
  width: 2240,
};

export const FEATURED_PAYONEER: FeaturedItem = {
  alt: 'Payoneer',
  height: 411,
  hover: {
    play: 'warm',
    quote:
      'Our founder shares the journey behind Staunch and how Payoneer helped us grow across borders.',
    size: 'sm',
  },
  id: 'payoneer',
  logo: 'payoneer',
  logoClassName: 'left-[21.93%] top-[42.03%] w-[56.14%]',
  rest: 'tint',
  src: '/images/landing/featured-payoneer-person.webp',
  width: 735,
};

export const FEATURED_BLIV: FeaturedItem = {
  alt: 'The Staunch team with the Bliv founders in front of the Bliv wall',
  height: 749,
  hover: {
    logo: 'yahoo',
    logoClassName: 'left-[18.42%] top-[43.05%] w-[63.16%]',
    play: 'brand',
    quote:
      'Explore Staunch’s perspective on how adaptable platforms help GLP-1 providers respond to market shifts and support sustainable growth.',
    size: 'sm',
  },
  id: 'bliv',
  rest: 'scrim',
  src: '/images/landing/featured-bliv-team.webp',
  width: 1157,
};

const PAYONEER_HOVER = {
  logo: 'payoneer',
  logoClassName: 'left-[26.81%] top-[43.6%] w-[46.38%]',
  play: 'warm',
  quote:
    'Our founder shares the journey behind Staunch and how Payoneer helped us grow across borders.',
  size: 'sm',
} satisfies FeaturedHover;

export const FEATURED_STAGE: FeaturedItem = {
  alt: 'A Staunch speaker on stage at a Payoneer event',
  height: 798,
  hover: PAYONEER_HOVER,
  id: 'stage',
  src: '/images/landing/featured-stage.webp',
  width: 1200,
};

export const FEATURED_THEATER: FeaturedItem = {
  alt: 'A full theatre watching a talk by the Staunch team',
  height: 858,
  hover: PAYONEER_HOVER,
  id: 'theater',
  src: '/images/landing/featured-theater.webp',
  width: 1290,
};

export const PAYONEER_RING = {
  alt: '',
  height: 256,
  src: '/images/landing/featured-payoneer-ring.webp',
  width: 256,
} as const;
