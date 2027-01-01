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
  company: {
    description:
      'Meet our team of reliable software developers. We design and develop scalable products for entrepreneurs, enterprises, and early startups.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/company',
    title: 'A Team of Reliable Software Developers - Staunch',
  },
  edtech: {
    description:
      'Staunch enables an e-learning platform through education software development services, empowering the EdTech industry.',
    image: '/images/og/edtech.jpg',
    imageAlt: 'Staunch EdTech page: Building the next generation of learning platforms',
    path: '/industries/edtech',
    title: 'Education Software Development Services | Staunch',
  },
  healthtech: {
    description:
      'As a HIPAA-compliant company specializing in custom healthcare software development services, we have a diverse portfolio of healthcare apps for the HealthTech industry.',
    image: '/images/og/healthtech.jpg',
    imageAlt: 'Staunch HealthTech page: Building America’s fastest-growing HealthTech platforms',
    path: '/industries/healthtech',
    title: 'Custom Healthcare Software Development Services - Staunch',
  },
  proptech: {
    description:
      'Staunch specializes in providing PropTech Software Development services that drive innovation and growth in the real estate sector.',
    image: '/images/og/proptech.jpg',
    imageAlt: 'Staunch PropTech page: We build the software behind modern real estate',
    path: '/industries/proptech',
    title: 'PropTech Software Development Services | Staunch',
  },
  mobileApp: {
    description:
      'Staunch is a leading mobile app development services company specializing in Android, iOS, and cross-platform mobile apps.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/services/mobile-app-development',
    title: 'Mobile App Development Services | Staunch',
  },
  customSoftware: {
    description:
      'Empower your business with custom software development services, including web apps, mobile apps, and AI-driven platforms, highly tailored to your business needs.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/services/custom-software-development',
    title: 'Custom Software Development Services - Staunch',
  },
  webApp: {
    description:
      'Staunch delivers high-performing Web App Development services, empowering businesses with scalable and intuitive solutions.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/services/web-app-development',
    title: 'Web App Development Services | Staunch',
  },
  caseStudyBackops: {
    description:
      'How Staunch built Relay for BackOps, an AI automation platform with general, voice and SMS agents that scaled claims processing from about 800 per week to 2,000 per day.',
    image: '/images/og/case-study-backops.jpg',
    imageAlt: 'BackOps warehouse with floating AI operations status cards',
    path: '/case-studies/backops',
    title: 'BackOps Case Study: AI Supply Chain Automation | Staunch',
  },
  caseStudySaferhealth: {
    description:
      'How Staunch built Safer Health, a multi-tenant telehealth and pharmacy platform connecting providers, pharmacies and patients across onboarding, treatment plans, payments and fulfillment.',
    image: '/images/og/case-study-saferhealth.jpg',
    imageAlt: 'Safer Health admin product details screen on a monitor',
    path: '/case-studies/saferhealth',
    title: 'Safer Health Case Study: Pharmacy Platform | Staunch',
  },
  caseStudyBliv: {
    description:
      'How Staunch designed and built Bliv, an end-to-end telehealth platform for GLP-1 weight management: automated intake, provider matching, pharmacy fulfillment and a patient portal.',
    image: '/images/og/case-study-bliv.jpg',
    imageAlt:
      'Bliv compounded semaglutide and oral tirzepatide bottles wrapped in a blue Bliv ribbon',
    path: '/case-studies/bliv',
    title: 'Bliv Case Study: GLP-1 Telehealth Platform | Staunch',
  },
  caseStudyHomebldr: {
    description:
      'How Staunch built Homebldr, a financing platform connecting real estate investors, agents and wholesalers to dozens of lenders, with AI-powered buy-box analysis.',
    image: '/images/og/case-study-homebldr.jpg',
    imageAlt: 'Homebldr property page on a tablet against an orange architectural backdrop',
    path: '/case-studies/homebldr',
    title: 'Homebldr Case Study: Real Estate Financing Platform | Staunch',
  },
  caseStudyInstashowing: {
    description:
      'How Staunch redesigned Instashowing: a centralized platform for booking property showings, coordinating appointments and managing offers.',
    image: '/images/og/case-study-instashowing.jpg',
    imageAlt: 'Illustrated modern house with a for-sale sign',
    path: '/case-studies/instashowing',
    title: 'Instashowing Case Study: Real Estate Showing Platform | Staunch',
  },
  caseStudyKarpa: {
    description:
      'How Staunch built Karpa Health, a white-label telehealth platform that lets clinics launch branded GLP-1, HRT/TRT and wellness care with provider matching, pharmacy fulfillment and automated refills.',
    image: '/images/og/case-study-karpa.jpg',
    imageAlt: 'Karpa Health telehealth platform over a map of the United States',
    path: '/case-studies/karpa',
    title: 'Karpa Health Case Study: White-Label Telehealth Platform | Staunch',
  },
  home: {
    description:
      'Staunch, a full-service technology company, is engineered to provide reliable technology solutions to businesses of all stripes.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/',
    title: 'Custom Software Development Company - Staunch',
  },
  ourWork: {
    description:
      'Products Staunch designed and built with founders and teams across health tech, prop tech, ed tech and AI, from first idea to a platform in production.',
    image: '/images/og/home.jpg',
    imageAlt: 'Staunch home page: Scaling businesses with AI and domain expertise',
    path: '/our-work',
    title: 'Our Portfolio & Case Studies | Staunch',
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

/** Case study pages, keyed by their URL slug. */
export const CASE_STUDY_SEO = {
  backops: SEO_PAGES.caseStudyBackops,
  bliv: SEO_PAGES.caseStudyBliv,
  homebldr: SEO_PAGES.caseStudyHomebldr,
  instashowing: SEO_PAGES.caseStudyInstashowing,
  karpa: SEO_PAGES.caseStudyKarpa,
  saferhealth: SEO_PAGES.caseStudySaferhealth,
} as const satisfies Record<string, SeoPage>;
