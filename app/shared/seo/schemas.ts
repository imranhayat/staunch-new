import { SITE_NAME } from '../site/constants';
import {
  absoluteUrl,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_LOGO_PATH,
  SITE_SOCIAL_LINKS,
  SITE_URL,
} from './constants';

const CONTEXT = 'https://schema.org';

export const organizationSchema = {
  '@context': CONTEXT,
  '@id': `${SITE_URL}/#organization`,
  '@type': 'Organization',
  address: { '@type': 'PostalAddress', ...SITE_ADDRESS },
  description:
    'Staunch is a full-service software development company offering web app development, mobile app development, custom software development, AI/ML, and UI/UX design services.',
  email: SITE_EMAIL,
  logo: absoluteUrl(SITE_LOGO_PATH),
  name: SITE_NAME,
  sameAs: Object.values(SITE_SOCIAL_LINKS),
  url: SITE_URL,
};

export const websiteSchema = {
  '@context': CONTEXT,
  '@id': `${SITE_URL}/#website`,
  '@type': 'WebSite',
  name: SITE_NAME,
  publisher: { '@id': `${SITE_URL}/#organization` },
  url: SITE_URL,
};

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[]) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      item: absoluteUrl(crumb.path),
      name: crumb.name,
      position: index + 1,
    })),
  };
}

export function faqSchema(items: readonly { answer: string; question: string }[]) {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
      name: item.question,
    })),
  };
}

export function serviceSchema(options: {
  description: string;
  offers: readonly string[];
  offersName: string;
  path: string;
  serviceType: string;
}) {
  return {
    '@context': CONTEXT,
    '@type': 'Service',
    areaServed: 'Worldwide',
    description: options.description,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      itemListElement: options.offers.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
      name: options.offersName,
    },
    provider: { '@id': `${SITE_URL}/#organization` },
    serviceType: options.serviceType,
    url: absoluteUrl(options.path),
  };
}
