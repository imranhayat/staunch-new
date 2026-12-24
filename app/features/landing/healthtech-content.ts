import { BOOK_CALL_URL } from '@/shared/site';
import { CLIENT_LOGOS } from '@/shared/site/logos';

import { CASE_STUDY_PAGE_PATHS } from './case-studies/helpers';

const IMAGES = '/images/healthtech';

export const HEALTHTECH_HERO_COPY = {
  description:
    'Staunch helps healthtech teams strategize, design, build, and launch secure, HIPAA-compliant applications that connect patients, providers, and data, backed by QA automation and modern DevSecOps, with AI woven in wherever it delivers real value.',
  flag: { height: 144, src: `${IMAGES}/hero-flag.webp`, width: 234 },
  pill: { height: 170, src: `${IMAGES}/hero-pill.webp`, width: 202 },
  press: {
    label: 'As seen in',
    logos: [
      { height: 42, name: 'Forbes', src: `${IMAGES}/press-forbes.svg`, width: 156 },
      { height: 47, name: 'Entrepreneur', src: `${IMAGES}/press-entrepreneur.svg`, width: 171 },
      { height: 47, name: 'Reuters', src: `${IMAGES}/press-reuters.svg`, width: 171 },
      { height: 47, name: 'Yahoo Finance', src: `${IMAGES}/press-yahoo-finance.svg`, width: 171 },
    ],
  },
  primaryCta: { href: BOOK_CALL_URL, label: 'Book a Discovery Call' },
  secondaryCta: { href: '#healthtech-case-studies', label: 'View Our Work' },
} as const;

const CAPABILITIES = `${IMAGES}/capabilities`;

export const HEALTHTECH_CAPABILITIES_COPY = {
  background: { height: 992, src: `${CAPABILITIES}/bg.webp`, width: 1400 },
  cta: { href: BOOK_CALL_URL, label: 'Let’s Talk' },
  deviceAlt: 'Phone showing the Bliv app and other health app screens',
  eyebrow: 'Capabilities',
  frame: {
    height: 1400,
    sizes: '(max-width: 699px) 60vw, 540px',
    src: `${CAPABILITIES}/frame.webp`,
    srcSet: `${CAPABILITIES}/frame-520.webp 520w, ${CAPABILITIES}/frame.webp 1028w`,
    width: 1028,
  },
  icons: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `${CAPABILITIES}/icon-${n}.svg`),
  items: [
    'Turn Scattered Patient Data Into One Compliant System',
    'Bring Clinics, Pharmacies, And Patients Under One Platform',
    'Stay HIPAA Compliant From Day One',
    'Automate Rx Routing Across Multiple Pharmacies & States',
    'Automate Your Operations Via HL7/FHIR Integrations',
    'Use AI To Speed Up Repetitive Work',
    'Cut Patient Intake Time: Days → Minutes',
    'Scale Telehealth: Hundreds → Thousands Of Patients',
    'Manage Multi-State Compliance Without Extra Headcount',
  ],
  screens: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
    sizes: '(max-width: 699px) 34vw, 300px',
    src: `${CAPABILITIES}/screen-${n}.webp`,
    srcSet: `${CAPABILITIES}/screen-${n}-320.webp 320w, ${CAPABILITIES}/screen-${n}.webp 600w`,
  })),
  title: 'What We Help You Do',
} as const;

export const HEALTHTECH_CASES_COPY = {
  title: 'Healthtech case studies',
} as const;

export const HEALTHTECH_SHOWCASE_COPY = {
  closing: 'And many more. Need a bespoke healthtech product?',
  closingCta: { href: BOOK_CALL_URL, label: 'Let’s Talk' },
  listLabel: 'Healthtech platforms',
  title: 'Customized for your business logic',
} as const;

export type ShowcaseIconName = 'care' | 'marketplace' | 'rx' | 'telehealth';

export interface ShowcaseTab {
  description: string;
  href: string;
  icon: ShowcaseIconName;
  id: string;
  label: string;
  linkLabel: string;
  logo: { alt: string; height: number; src: string; width: number };
  title: string;
  visual: { alt: string; height: number; src: string; width: number };
}

const visual = (name: string, alt: string) => ({
  alt,
  height: 996,
  src: `${IMAGES}/${name}.webp`,
  width: 1038,
});

export const HEALTHTECH_SHOWCASE_TABS: readonly ShowcaseTab[] = [
  {
    description:
      'Full patient journey: intake, provider matching, and treatment management in one build.',
    href: CASE_STUDY_PAGE_PATHS.bliv,
    icon: 'telehealth',
    id: 'telehealth',
    label: 'Telehealth & GLP-1 Platforms',
    linkLabel: 'See Bliv: 0 to MVP in 60',
    logo: { alt: 'Bliv', height: 47, src: CLIENT_LOGOS.bliv.src, width: 81 },
    title: 'Telehealth & GLP-1 Platforms',
    visual: visual(
      'tab-telehealth',
      'Video consult with an intake completed and a follow-up scheduled',
    ),
  },
  {
    description:
      'Compliance and logistics layer that clinics need to offer HRT / TRT without extra headcount.',
    href: CASE_STUDY_PAGE_PATHS.saferhealth,
    icon: 'rx',
    id: 'hrt-rx',
    label: 'HRT & Rx Routing Systems',
    linkLabel: 'See Our SaferHealth Work',
    logo: { alt: 'SaferHealth', height: 48, src: CLIENT_LOGOS.saferhealth.src, width: 210 },
    title: 'HRT & Rx Routing Systems',
    visual: visual('tab-hrt', 'Prescription status from provider review to delivery'),
  },
  {
    description: 'Track outcomes and stay connected with patients between visits.',
    href: CASE_STUDY_PAGE_PATHS.sparrowell,
    icon: 'care',
    id: 'care-management',
    label: 'Care Management & Patient Portals',
    linkLabel: 'See Sparrowell: 30k+ Patient',
    logo: { alt: 'SparroWell', height: 32, src: CLIENT_LOGOS.sparrowell.src, width: 202 },
    title: 'Care Management & Patient Portals',
    visual: visual('tab-care', 'Patient portal with heart rate, care plan and care team message'),
  },
  {
    description: 'One platform for providers, patients, and healthcare services.',
    href: CASE_STUDY_PAGE_PATHS.sonarrx,
    icon: 'marketplace',
    id: 'marketplace',
    label: 'Healthcare Marketplaces',
    linkLabel: 'See SonarRx',
    logo: { alt: 'SonarRx', height: 36, src: CLIENT_LOGOS.sonarrx.src, width: 149 },
    title: 'Healthcare Marketplaces',
    visual: visual('tab-marketplace', 'Find care search with provider listings and booking'),
  },
];
