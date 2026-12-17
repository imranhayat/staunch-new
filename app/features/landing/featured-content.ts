export type FeaturedLogo = 'payoneer' | 'yahoo';

export interface FeaturedHover {
  quote: string;
  size: 'lg' | 'sm';
}

export interface FeaturedItem {
  alt: string;
  height: number;
  hover: FeaturedHover;
  /** The article the card links to from its arrow. */
  href: string;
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
    quote:
      'Our CEO, Sohail Aslam, shares why scalable technology and compliant workflows matter as GLP-1 providers navigate regulatory change.',
    size: 'lg',
  },
  href: 'https://www.forbes.com/sites/tanyaakim/2026/07/22/glp-1-telehealth---from-the-access-boom-to-regulatory-reckoning/',
  id: 'forbes',
  src: '/images/landing/featured-forbes.webp',
  width: 2240,
};

export const FEATURED_YAHOO: FeaturedItem = {
  alt: 'A smiling woman wearing earbuds on a train',
  height: 528,
  hover: {
    quote:
      'Explore Staunch’s perspective on how adaptable platforms help GLP-1 providers respond to market shifts and support sustainable growth.',
    size: 'sm',
  },
  href: 'https://uk.finance.yahoo.com/news/glp-1-telehealth-access-boom-220601076.html',
  id: 'yahoo',
  logo: 'yahoo',
  logoClassName: 'left-[18.42%] top-[42.05%] w-[63.16%]',
  rest: 'tint',
  src: '/images/landing/featured-yahoo-woman.webp',
  width: 912,
};

export const FEATURED_PAYONEER: FeaturedItem = {
  alt: 'Payoneer',
  height: 411,
  hover: {
    quote:
      'Our founder shares the journey behind Staunch and how Payoneer helped us grow across borders.',
    size: 'sm',
  },
  href: 'https://www.payoneer.com/success-stories/sohail-aslam/',
  id: 'payoneer',
  logo: 'payoneer',
  logoClassName: 'left-[21.93%] top-[40.91%] w-[56.14%]',
  rest: 'tint',
  src: '/images/landing/featured-payoneer-person.webp',
  width: 735,
};

export const PAYONEER_RING = {
  alt: '',
  height: 256,
  src: '/images/landing/featured-payoneer-ring.webp',
  width: 256,
} as const;
