import { SERVICE_ICONS } from './logos';
import type { SiteNavLink } from './nav';

export interface NavPanelImage {
  alt: string;
  height: number;
  src: string;
  width: number;
}

export interface NavServiceItem extends SiteNavLink {
  /** One line under the title in the list. */
  description: string;
  /** Sentence in the preview. */
  blurb: string;
  image: NavPanelImage;
  tags: readonly string[];
}

export interface NavIndustryItem extends SiteNavLink {
  description: string;
  image: NavPanelImage;
}

export type NavPanelContent =
  | { kind: 'services'; heading: string; items: readonly NavServiceItem[] }
  | { kind: 'industries'; heading: string; items: readonly NavIndustryItem[] };

/** Desktop submenu content, keyed by the label of the `SITE_NAV` group it belongs to. */
export const NAV_PANELS: Readonly<Record<string, NavPanelContent>> = {
  'What we do': {
    heading: 'Services',
    items: [
      {
        blurb: 'Dashboards, portals and SaaS, shipped fast.',
        description: 'Platforms, portals and SaaS',
        href: '/services/web-app-development',
        icon: SERVICE_ICONS.globeOutline,
        image: {
          alt: 'A web app dashboard',
          height: 1026,
          src: '/images/case-studies/instashowing/screen-dashboard.webp',
          width: 850,
        },
        label: 'Web App Development',
        tags: ['React', 'Next.js', 'Node'],
      },
      {
        blurb: 'One system that connects the tools you already run.',
        description: 'Systems that fit your workflow',
        href: '/services/custom-software-development',
        icon: SERVICE_ICONS.desktopComputerOutline,
        image: {
          alt: 'A custom operations system',
          height: 972,
          src: '/images/ai/case-backops-bg.webp',
          width: 1618,
        },
        label: 'Custom Software Development',
        tags: ['Integrations', 'Automation', 'APIs'],
      },
      {
        blurb: 'Agents and copilots wired into your real data.',
        description: 'Agents, copilots and automation',
        href: '/services/ai-development-services',
        icon: SERVICE_ICONS.sparklesOutline,
        image: {
          alt: 'An AI writing assistant',
          height: 941,
          src: '/images/ai/case-writenow-bg.webp',
          width: 1672,
        },
        label: 'AI Development',
        tags: ['LLM apps', 'Agents', 'RAG'],
      },
      {
        blurb: 'One codebase, smooth on every device.',
        description: 'iOS and Android, built to feel native',
        href: '/services/mobile-app-development',
        icon: SERVICE_ICONS.terminalOutline,
        image: {
          alt: 'A mobile app screen',
          height: 1026,
          src: '/images/case-studies/instashowing/screen-mobile-app.webp',
          width: 850,
        },
        label: 'Mobile App Development',
        tags: ['iOS', 'Android', 'React Native'],
      },
      {
        blurb: 'Clickable prototypes before a line of production code.',
        description: 'Prototype-first product design',
        href: '/services/user-experience-design',
        icon: SERVICE_ICONS.colorSwatchOutline,
        image: {
          alt: 'A product profile card design',
          height: 1026,
          src: '/images/case-studies/instashowing/screen-profile-card.webp',
          width: 769,
        },
        label: 'UI UX Design',
        tags: ['Prototypes', 'Design systems', 'Research'],
      },
    ],
    kind: 'services',
  },
  Expertise: {
    heading: 'Core industries',
    items: [
      {
        description:
          'Telehealth, GLP-1/HRT, chronic care and pharmacy platforms, with compliance built in from day one.',
        href: '/industries/healthtech',
        icon: SERVICE_ICONS.clinicOutline,
        image: { alt: '', height: 1024, src: '/images/landing/health-lungs.webp', width: 1024 },
        label: 'Healthtech',
      },
      {
        description:
          'Showing platforms, brokerage tools and investment analysis engines our clients grow on.',
        href: '/industries/proptech',
        icon: SERVICE_ICONS.enterpriseOutline,
        image: { alt: '', height: 1254, src: '/images/landing/prop-house.webp', width: 1254 },
        label: 'Proptech',
      },
      {
        description:
          'Learners, instructors and institutions in one system, built to the same standard as regulated work.',
        href: '/industries/edtech',
        icon: SERVICE_ICONS.bookOutline,
        image: { alt: '', height: 1254, src: '/images/landing/edu-folder.webp', width: 1254 },
        label: 'Edtech',
      },
    ],
    kind: 'industries',
  },
};
