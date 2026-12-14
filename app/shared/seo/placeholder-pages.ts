import { SEO_PAGES, type SeoPage } from './pages';

export interface PlaceholderPage extends SeoPage {
  /** Visible H1. */
  heading: string;
  /** The old site listed this URL in its sitemap. */
  inSitemap: boolean;
}

function placeholder(
  path: string,
  heading: string,
  title: string,
  description: string,
  inSitemap = true,
): PlaceholderPage {
  return {
    description,
    heading,
    image: SEO_PAGES.home.image,
    imageAlt: SEO_PAGES.home.imageAlt,
    inSitemap,
    path,
    title,
  };
}

const GENERIC_DESCRIPTION =
  "We're a global software engineering company partnering with clients to drive exceptional customer value";

/**
 * Pages of the previous site whose design is not built yet. Each keeps its old URL and its old title and
 * description so search results stay the same. The page shows a "coming soon" notice until real content arrives.
 */
export const PLACEHOLDER_PAGES: readonly PlaceholderPage[] = [
  placeholder(
    '/company',
    'Company',
    'A Team of Reliable Software Developers - Staunch',
    'Meet our team of reliable software developers. We design and develop scalable products for entrepreneurs, enterprises, and early startups.',
  ),
  placeholder(
    '/contact-us',
    'Contact us',
    'Get in Touch with our Technology Experts - Staunch',
    'Are you looking for a software development company in your proximity? Get in touch with our technology experts now.',
  ),
  placeholder(
    '/services',
    'Services',
    'Software Development Services Company - Staunch',
    'Looking for a software development services company in USA? Our team of AI-vetted software developers can help you meet your business needs.',
  ),
  placeholder(
    '/services/web-app-development',
    'Web app development',
    'Web App Development Services | Staunch',
    'Staunch delivers high-performing Web App Development services, empowering businesses with scalable and intuitive solutions.',
  ),
  placeholder(
    '/services/custom-software-development',
    'Custom software development',
    'Custom Software Development Services - Staunch',
    'Empower your business with custom software development services, including web apps, mobile apps, and AI-driven platforms, highly tailored to your business needs.',
  ),
  placeholder(
    '/services/mobile-app-development',
    'Mobile app development',
    'Mobile App Development Services | Staunch',
    'Staunch is a leading mobile app development services company specializing in Android, iOS, and cross-platform mobile apps.',
  ),
  placeholder(
    '/services/user-experience-design',
    'User experience design',
    'UI/UX Design and Development Services | Staunch',
    'Staunch offers industry-focused UI/UX Design & Development services to create pixel-perfect interfaces for next-generation apps.',
  ),
  placeholder(
    '/industries',
    'Industries',
    'Industries We Serve - EdTech, PropTech & HealthTech - Staunch',
    'Staunch specializes in delivering cutting-edge solutions for EdTech, PropTech, and HealthTech industries.',
  ),
  placeholder(
    '/industries/healthtech',
    'HealthTech',
    'Custom Healthcare Software Development Services - Staunch',
    'As a HIPAA-compliant company specializing in custom healthcare software development services, we have a diverse portfolio of healthcare apps for the HealthTech industry.',
  ),
  placeholder(
    '/industries/edtech',
    'EdTech',
    'Education Software Development Services | Staunch',
    'Staunch enables an e-learning platform through education software development services, empowering the EdTech industry.',
  ),
  placeholder(
    '/industries/proptech',
    'PropTech',
    'PropTech Software Development Services | Staunch',
    'Staunch specializes in providing PropTech Software Development services that drive innovation and growth in the real estate sector.',
  ),
  placeholder('/faqs', 'FAQs', 'FAQs | Staunch', GENERIC_DESCRIPTION, false),
  placeholder(
    '/our-work',
    'Our work',
    'Our Portfolio & Case Studies | Staunch',
    GENERIC_DESCRIPTION,
    false,
  ),
];

export function findPlaceholderPage(pathname: string) {
  const path = pathname.replace(/\/+$/, '').toLowerCase();

  return PLACEHOLDER_PAGES.find((page) => page.path === path);
}
