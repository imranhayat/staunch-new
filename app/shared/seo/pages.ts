export interface SeoPage {
  description: string;
  /** Path to a 1200x630 image under `public/`. */
  image: string;
  imageAlt: string;
  path: string;
  title: string;
}

/**
 * Search and social copy for every indexable page. The sitemap reads this list too, so a page that is added here is
 * listed there. Titles end with the site name; descriptions stay under about 160 characters.
 */
export const SEO_PAGES = {
  ai: {
    description:
      'Give your business a much-needed boost with Staunch’s advanced Artificial Intelligence & Machine Learning services.',
    image: '/images/og/ai.jpg',
    imageAlt:
      'Staunch AI robot above the headline "Move beyond AI that answers. Build AI that works."',
    path: '/services/ai-development-services',
    title: 'Artificial Intelligence & Machine Learning Services | Staunch',
  },
  home: {
    description:
      'Staunch, a full-service technology company, is engineered to provide reliable technology solutions to businesses of all stripes.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/',
    title: 'Custom Software Development Company - Staunch',
  },
  privacy: {
    description:
      "We're a global software engineering company partnering with clients to drive exceptional customer value",
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/privacy-policy',
    title: 'Privacy Policy | Staunch',
  },
} as const satisfies Record<string, SeoPage>;
