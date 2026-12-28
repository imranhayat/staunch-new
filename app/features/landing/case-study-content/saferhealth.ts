import { cn } from '@/shared/lib/utils';
import { CLIENT_LOGOS } from '@/shared/site/logos/clients';

import { HERO_PICTURE_SAFERHEALTH, HERO_WASH_SAFERHEALTH } from './hero-picture';
import { caseImage, caseVideo } from './images';
import { RELATED_CASES } from './related';
import type { CaseStudyContent } from './types';

const img = (
  name: string,
  w: number,
  h: number,
  alt: string,
  position?: string,
  viewBox?: string,
) => caseImage(`saferhealth/${name}`, w, h, alt, position, viewBox);

const LOGO = { alt: 'Safer Health', ...CLIENT_LOGOS.saferhealthReverse };

const VIDEO_MASK =
  'object-cover 900:object-contain 900:mask-[linear-gradient(to_right,transparent_11.3%,black_23.6%,black_76.4%,transparent_88.7%),linear-gradient(to_bottom,black_86%,transparent)] 900:mask-intersect';

const solutionVideo = (n: number, label: string) =>
  caseVideo('saferhealth', `solution-${n}`, label, `saferhealth/solution-${n}-poster`);

const SOLUTION_VIDEOS = [
  'Patients management: components build in, then a cursor moves through stats, search and patient rows',
  'Treatment plan details: orders, prescriptions, price breakdown and shipping build in and are reviewed',
  'Product catalogue: stats, filters and product rows build in, then a cursor reviews them',
  'Patient onboarding: personal details and health information steps build in while a cursor fills through the form',
  'Pharmacy orders management: stats, tabs and order rows build in while a cursor reviews them',
  'Product catalog: provider list, pricing rows and markup chips build in while a cursor reviews them',
  'Role-based access: pharmacy, provider and patient detail screens build in while a cursor reviews them',
].map((label, index) => solutionVideo(index + 1, label));

export const SAFERHEALTH: CaseStudyContent = {
  accentClassName: 'text-brand-backops',
  challenge: {
    frame: 'portrait',
    intro:
      'Building a pharmacy platform from the ground up required designing how providers, pharmacies, and patients would interact across the entire medication journey.',
    kind: 'rows',
    rows: [
      {
        body: 'Providers, pharmacies, and patients had no centralized way to manage the full journey from prescribing medication to completing an order.',
        image: img('challenge-1', 1082, 1620, 'Fragmented medication commerce'),
        lead: 'Fragmented medication commerce:',
      },
      {
        body: 'Providers needed a way to bring patients into their practice, manage medical information, and create treatment plans without relying on disconnected processes.',
        image: img('challenge-2', 1082, 1623, 'Complex provider onboarding'),
        lead: 'Complex provider onboarding:',
      },
      {
        body: 'Providers needed access to both compounded and commercial medications from participating pharmacies to offer patients different treatment options.',
        className: 'min-h-27',
        image: img('challenge-3', 1082, 1623, 'Limited medication access'),
        lead: 'Limited medication access:',
      },
      {
        body: 'Coordinating pharmacy costs, provider markups, and platform earnings required a transparent commercial model.',
        image: img('challenge-4', 1082, 1623, 'Unclear pricing and revenue distribution'),
        lead: 'Unclear pricing and revenue distribution:',
      },
      {
        body: 'Turning a treatment plan into a fulfilled medication order required coordination between the prescribing provider and the supplying pharmacy.',
        image: img('challenge-5', 1082, 1621, 'Disconnected prescription fulfillment'),
        lead: 'Disconnected prescription fulfillment:',
      },
      {
        body: 'Providers needed the flexibility to bill patients directly or through their clinics, while accommodating different medication delivery preferences.',
        image: img('challenge-6', 1082, 1623, 'Inflexible payment and delivery arrangements'),
        lead: 'Inflexible payment and delivery arrangements:',
      },
    ],
  },
  hero: {
    blurb:
      'A multi-tenant pharmacy platform covering patient onboarding, prescriptions, treatment plans, and order fulfillment.',
    blurbClassName: 'max-w-121 text-white',
    brandLogo: LOGO,
    chips: [{ active: true, label: 'Healthtech' }, { label: 'Increased pharmacy sales' }],
    className: cn('max-sm:bg-neutral-1850 900:aspect-[1318/825]', HERO_WASH_SAFERHEALTH),
    featureFrameClassName: 'aspect-[4/3] bg-black dark:bg-black 900:aspect-[1440/836]',
    image: img('hero', 1318, 825, 'Safer Health admin product details screen on a monitor'),
    imageClassName: cn('sm:object-left-bottom', HERO_PICTURE_SAFERHEALTH),
    kind: 'banner',
    overlayClassName:
      'max-900:bg-linear-to-b max-900:from-neutral-1850/90 max-900:via-neutral-1850/75 max-900:via-55% max-900:to-neutral-1850/30',
    overlayImage: img('hero-overlay', 1318, 825, ''),
    subtitle: 'Pharmacy partner',
    subtitleClassName: 'text-white-a70',
    summary: {
      after: '.',
      before: 'One platform for ',
      className:
        'w-[min(--spacing(250),calc(100%---spacing(7)))] border-white-a40 bg-linear-[135deg,var(--color-white-a25),var(--color-white-a10)] 900:px-9 900:pt-5 900:pb-4.5',
      logo: LOGO,
      logoClassName: 'h-7.5 900:h-7.5',
      mark: 'providers, pharmacies and patients',
      markClassName: 'text-primary-150',
      textClassName:
        'text-white 900:text-[clamp(--spacing(5),1.67vw,--spacing(6))] 900:whitespace-nowrap',
    },
    title: 'Safer Health',
    titleClassName: 'font-medium text-white',
    video: caseVideo(
      'saferhealth',
      'hero',
      'Safer Health admin dashboard shown on a laptop',
      'saferhealth/hero-poster',
    ),
    videoClassName: VIDEO_MASK,
  },
  markClassName: 'bg-brand-backops text-white',
  overview: {
    headline:
      'Staunch built a custom platform bringing the entire medication commerce workflow into one system.',
    label: 'overview',
    paragraphs: [
      'Safer Health is a multi-tenant telehealth and pharmacy platform connecting healthcare providers, pharmacies, and patients.',
      'Staunch built a custom platform covering patient onboarding, treatment plans, prescription management, medication pricing, payments, and pharmacy fulfillment for both compounded and commercial medications.',
      'The platform was designed to support four distinct user roles: admins, providers, pharmacies, and patients, each with dedicated interfaces and permissions. Its multi-tenant architecture brings the entire medication commerce workflow into one system, giving Safer Health a scalable foundation to manage provider and pharmacy relationships, oversee transactions, and expand its network.',
    ],
    softFrom: 8,
  },
  related: RELATED_CASES,
  screens: {
    durationSeconds: 100,
    fit: 'cover',
    images: [
      img(
        'screen-1',
        850,
        1026,
        'Providers and pharmacy staff reviewing a patient on a shared screen',
      ),
      img('screen-2', 850, 1026, 'Safer Health provider onboarding: personal details'),
      img('screen-3', 850, 1026, 'Pharmacist handing over a prescription bag'),
      img('screen-4', 850, 1026, 'Safer Health admin dashboard'),
      img('screen-5', 850, 1026, 'Provider reviewing results with a patient on a tablet'),
      img('screen-6', 850, 1026, 'Pharmacists checking a prescription with a tablet'),
      img('screen-7', 850, 1026, 'Safer Health admin: pharmacies list and pharmacy details'),
      img('screen-8', 850, 1026, 'Safer Health patient details with active medications'),
    ],
    itemWidth: 425,
    radiusClassName: 'rounded-lg',
  },
  slug: 'saferhealth',
  solution: {
    intro:
      'A centralized pharmacy platform connecting providers, patients, and pharmacies across the medication journey. Staunch built Safer Health as a multi-tenant platform with dedicated workflows for each participant, bringing patient management, treatment plans, medication sales, payments, and pharmacy fulfillment into one system.',
    mediaAspect: 1.6,
    mediaShare: 58,
    scrollPerStep: 575,
    steps: [
      {
        copy: {
          after:
            ', maintain medical histories, and manage patient relationships through dedicated accounts.',
          before: 'Providers can add patients individually or through ',
          mark: 'bulk CSV uploads',
        },
        id: 'patients',
        media: { kind: 'video', video: SOLUTION_VIDEOS[0] },
        title: 'Provider and patient management',
      },
      {
        copy: {
          after: ', and submit plans for administrative approval.',
          before:
            'Providers can create treatment plans, select medications, configure dosage instructions using ',
          mark: 'reusable templates',
        },
        id: 'treatment-plans',
        media: { kind: 'video', video: SOLUTION_VIDEOS[1] },
        title: 'Treatment plan management',
      },
      {
        copy: {
          after:
            ' with product details, wholesale pricing, variants, shipping information, and NDC codes for commercial drugs.',
          before: 'Pharmacies can list ',
          mark: 'both medication types',
        },
        id: 'medications',
        media: { kind: 'video', video: SOLUTION_VIDEOS[2] },
        title: 'Compounded and commercial medications',
      },
      {
        copy: {
          after: ' to access their account, review their treatment plan, and proceed with payment.',
          before: 'Once a treatment plan is approved and activated, ',
          mark: 'patients receive an invitation',
        },
        id: 'onboarding',
        media: { kind: 'video', video: SOLUTION_VIDEOS[3] },
        title: 'Automated patient onboarding',
      },
      {
        copy: {
          after: ' based on product availability.',
          before:
            'Orders are routed to the pharmacy supplying the selected medication, where pharmacies can ',
          mark: 'accept or reject requests',
        },
        id: 'orders',
        media: { kind: 'video', video: SOLUTION_VIDEOS[4] },
        title: 'Pharmacy order management',
      },
      {
        copy: {
          after: ', as well as direct-to-patient and ship-to-clinic delivery arrangements.',
          before: 'Providers can choose between ',
          mark: 'patient and clinic billing',
        },
        id: 'billing',
        media: { kind: 'video', video: SOLUTION_VIDEOS[5] },
        title: 'Flexible billing and fulfillment',
      },
      {
        copy: {
          after: '.',
          before:
            'Dedicated interfaces, permissions, and access levels for admins, providers, pharmacies, and patients, ensuring each user can access and manage ',
          mark: 'only the functions relevant to their role',
        },
        id: 'roles',
        media: { kind: 'video', video: SOLUTION_VIDEOS[6] },
        title: 'Role-based access control',
      },
    ],
  },
  stats: {
    image: img('overview', 1470, 946, 'Safer Health admin dashboard on a tablet'),
    items: [
      { caption: 'User roles', value: '4' },
      { caption: 'Medication types', value: '2' },
      { caption: 'Multi-tenant platform', value: '1' },
    ],
    variant: 'list',
  },
  techStack: false,
};
