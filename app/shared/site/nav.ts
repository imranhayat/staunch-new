import { DESIGN_STUDIO_URL } from './constants';
import type { SiteAsset } from './logos';
import { SERVICE_ICONS } from './logos';

export interface SiteNavLink {
  href: string;
  label: string;
  icon?: SiteAsset;
  /** Leaves the site: opens in a new tab. */
  external?: boolean;
}

export type SiteNavLeaf = SiteNavLink;

export interface SiteNavGroup {
  label: string;
  /** Heading shown at the top of the panel. */
  heading: string;
  /** Links in the panel, then the "view all" link at the bottom. */
  links: readonly SiteNavLink[];
  viewAll: SiteNavLink;
}

export type SiteNavItem = SiteNavLeaf | SiteNavGroup;

export function isNavGroup(item: SiteNavItem): item is SiteNavGroup {
  return 'links' in item;
}

export const SITE_NAV: readonly SiteNavItem[] = [
  {
    heading: 'Services',
    label: 'What we do',
    links: [
      {
        href: '/services/web-app-development',
        icon: SERVICE_ICONS.globeOutline,
        label: 'Web App Development',
      },
      {
        href: '/services/custom-software-development',
        icon: SERVICE_ICONS.desktopComputerOutline,
        label: 'Custom Software Development',
      },
      {
        href: '/services/ai-development-services',
        icon: SERVICE_ICONS.sparklesOutline,
        label: 'AI Development',
      },
      {
        href: '/services/mobile-app-development',
        icon: SERVICE_ICONS.terminalOutline,
        label: 'Mobile App Development',
      },
      {
        external: true,
        href: DESIGN_STUDIO_URL,
        icon: SERVICE_ICONS.colorSwatchOutline,
        label: 'UI UX Design',
      },
    ],
    viewAll: { href: '/services', label: 'View all services' },
  },
  {
    heading: 'Expertise',
    label: 'Expertise',
    links: [
      { href: '/industries/proptech', icon: SERVICE_ICONS.enterpriseOutline, label: 'Prop Tech' },
      { href: '/industries/healthtech', icon: SERVICE_ICONS.clinicOutline, label: 'Health Tech' },
      { href: '/industries/edtech', icon: SERVICE_ICONS.bookOutline, label: 'Ed Tech' },
    ],
    viewAll: { href: '/industries', label: 'View all industries' },
  },
  { href: '/our-work', label: 'Our work' },
  { href: '/company', label: 'Company' },
];
