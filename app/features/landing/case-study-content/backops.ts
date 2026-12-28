import { cn } from '@/shared/lib/utils';

import { HERO_PICTURE_BACKOPS, HERO_WASH_BACKOPS } from './hero-picture';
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
) => caseImage(`backops/${name}`, w, h, alt, position, viewBox);

const solutionVideo = (n: number, label: string) =>
  caseVideo('backops', `solution-${n}`, label, `backops/solution-${n}-poster`);

export const BACKOPS: CaseStudyContent = {
  accentClassName: 'text-brand-backops',
  challenge: {
    frame: 'portrait',
    intro: 'The businesses faced several operational bottlenecks.',
    kind: 'rows',
    rows: [
      {
        body: 'Staff handled each claim through multiple steps, limiting throughput to approximately 800 claims per week.',
        image: img('challenge-1', 1082, 1534, 'Manual claim processing'),
        lead: 'Manual claim processing:',
      },
      {
        body: 'Tracking claim progress and responding to status inquiries required repeated manual effort from operations and support teams.',
        image: img('challenge-2', 1082, 1534, 'Fragmented follow-ups'),
        lead: 'Fragmented follow-ups:',
      },
      {
        body: 'Teams navigated multiple platforms, websites, and databases to complete claim-related tasks, making end-to-end coordination difficult.',
        className: 'min-h-27',
        image: img('challenge-3', 1082, 1534, 'Disconnected systems'),
        lead: 'Disconnected systems:',
      },
      {
        body: 'Human agents handled inbound calls, emails, and SMS individually, restricting the volume of inquiries they could manage.',
        image: img('challenge-4', 1082, 1534, 'Limited customer support capacity'),
        lead: 'Limited customer support capacity:',
      },
      {
        body: 'Manual processes left little flexibility to automate operations around custom business rules, events, and triggers.',
        image: img('challenge-5', 1082, 1534, 'Rigid workflows'),
        lead: 'Rigid workflows:',
      },
      {
        body: 'Tracking shipments and keeping customers updated on claim and delivery statuses added to ongoing operational workloads.',
        image: img('challenge-6', 1082, 1534, 'Manual shipment tracking'),
        lead: 'Manual shipment tracking:',
      },
    ],
  },
  hero: {
    blurb:
      'An AI-powered platform helping logistics, manufacturing, and distribution businesses automate claims processing, shipment tracking, status updates, and customer support across their operations.',
    blurbClassName: 'max-w-121 font-light text-white',
    blurClassName: 'backdrop-blur-md mask-[linear-gradient(90deg,black_30%,transparent_58%)]',
    chips: [{ active: true, label: 'AI-powered supply chain' }, { label: 'Autonomous operations' }],
    className: cn(
      'max-sm:bg-[color-mix(in_srgb,var(--color-warning-850)_70%,var(--color-neutral-1850))]',
      HERO_WASH_BACKOPS,
    ),
    featureFrameClassName: 'aspect-[1440/836]',
    image: img('hero', 2520, 1514, 'BackOps warehouse with floating AI operations status cards'),
    imageClassName: cn('sm:object-left-bottom', HERO_PICTURE_BACKOPS),
    kind: 'banner',
    overlayClassName:
      'max-900:bg-linear-to-b max-900:from-warning-850/75 max-900:via-warning-850/60 max-900:via-60% max-900:to-warning-850/0 max-900:to-100% bg-linear-[28deg] from-warning-850/95 via-warning-850/28 via-42% to-warning-850/0 to-62% after:absolute after:inset-0 after:bg-linear-to-b after:from-neutral-250/30 after:via-neutral-250/18 after:via-45% after:to-neutral-250/0 after:to-80%',
    subtitle: 'Intelligent Supply Chain Automation',
    subtitleClassName: 'text-white-a90',
    summary: {
      after: ', AI agents that run claims and customer operations.',
      before: 'Building ',
      className:
        'w-[min(--spacing(236),calc(100%---spacing(7)))] max-sm:bg-white/92 max-sm:bg-none 900:px-9 900:pt-5 900:pb-4.5',
      logo: img('logo', 400, 93, 'BackOps'),
      logoClassName: 'h-7.5 900:h-7.5',
      mark: 'Relay',
      markClassName: 'text-brand-backops',
      textClassName: '900:text-[clamp(--spacing(5),1.67vw,--spacing(6))] 900:whitespace-nowrap',
    },
    title: 'BackOps',
    titleClassName: 'font-medium text-white',
    video: caseVideo('backops', 'hero', 'BackOps product film', 'backops/hero-poster'),
  },
  markClassName: 'bg-brand-backops text-white',
  overview: {
    headline:
      'Staunch built Relay for BackOps, automating claims and customer operations at logistics scale.',
    label: 'overview',
    paragraphs: [
      'Staunch built Relay for BackOps, an AI-powered platform automating claims and customer operations for large supply-chain and logistics businesses, including claim submissions, follow-ups, shipment tracking, status updates, and customer support.',
      'Relay uses three specialized agents: General Agent processes emails and operational requests, Voice Agent handles inbound calls, and SMS Agent manages text conversations.',
      'Businesses configure their own workflows, business rules, events, and triggers, while agents use integrated tools to execute tasks across existing systems. This configurable automation has helped scale claims processing from approximately 800 per week to up to 2,000 per day.',
    ],
    softFrom: 8,
  },
  related: RELATED_CASES,
  screens: {
    durationSeconds: 100,
    fit: 'cover',
    images: [
      img('screen-1', 850, 1026, 'BackOps warehouse team'),
      img('screen-2', 850, 1026, 'BackOps credentials screen'),
      img('screen-3', 850, 1026, 'BackOps supply chain network'),
      img('screen-4', 850, 1026, 'BackOps recording screen'),
      img('screen-5', 850, 1026, 'BackOps operations lead'),
      img('screen-6', 850, 1026, 'BackOps claim type screen'),
      img('screen-7', 850, 1026, 'BackOps warehouse control room'),
      img('screen-8', 850, 1026, 'BackOps supervisor on the floor'),
    ],
    itemWidth: 425,
    radiusClassName: 'rounded-lg',
  },
  slug: 'backops',
  solution: {
    intro:
      'A configurable AI platform for automating claims and enterprise operations. Staunch built Relay, an AI automation platform that allows each business to configure its own workflows, business rules, events, and triggers around its operational requirements.',
    mediaAspect: 1.6,
    mediaShare: 58,
    scrollPerStep: 575,
    steps: [
      {
        copy: {
          after:
            ', business logic, events, and triggers to automate operational processes around their requirements.',
          before: 'Lets businesses ',
          mark: 'define their own workflows',
        },
        id: 'workflows',
        media: {
          kind: 'video',
          video: solutionVideo(1, 'Custom workflow automation: BackOps generating a workflow'),
        },
        title: 'Custom workflow automation',
      },
      {
        copy: {
          after:
            ', following defined workflows and using tools to research information, take action, and respond.',
          before: 'Process ',
          mark: 'emails and asynchronous requests',
        },
        id: 'general-agents',
        media: {
          kind: 'video',
          video: solutionVideo(
            2,
            'General AI agents: workspaces with role-based access and an analytics dashboard of hours saved',
          ),
        },
        title: 'General AI agents',
      },
      {
        copy: {
          after:
            ', interact with customers, execute workflows, and resolve inquiries before escalation.',
          before: 'Handle ',
          mark: 'inbound calls in real time',
        },
        id: 'voice-agents',
        media: {
          kind: 'video',
          video: solutionVideo(
            3,
            'AI voice agents: an inbound call answered by an AI agent, a live waveform and transcript, and the issue resolved',
          ),
        },
        title: 'AI voice agents',
      },
      {
        copy: {
          after: ', respond between customer messages, and use integrated tools to take action.',
          before: 'Manage ',
          mark: 'inbound text conversations',
        },
        id: 'sms-agents',
        media: {
          kind: 'video',
          video: solutionVideo(
            4,
            'Omnichannel intake: an email, a voice call transcription and a chat message arriving',
          ),
        },
        title: 'AI SMS agents',
      },
      {
        copy: {
          after: '.',
          before:
            'Connects with APIs, browser-based platforms, and databases to execute tasks across ',
          mark: 'existing enterprise systems',
        },
        id: 'integrations',
        media: {
          kind: 'video',
          video: solutionVideo(
            5,
            'Multi-layer system integrations: Gmail, NetSuite, Carrier Portal and Slack connected to a workflow, with self-healing recovery',
          ),
        },
        title: 'Multi-layer system integrations',
      },
      {
        copy: {
          after: ' across operations.',
          before:
            'Automates claim submissions, follow-ups, status updates, and shipment tracking, ',
          mark: 'reducing manual coordination',
        },
        id: 'claims',
        media: {
          kind: 'video',
          video: solutionVideo(
            6,
            'Claims and shipment automation: recording a claim submission workflow in the Shipment Portal',
          ),
        },
        title: 'Claims and shipment automation',
      },
    ],
  },
  stats: {
    image: img(
      'overview',
      2374,
      1538,
      'BackOps poster mockup',
      '52.684% 46.8237%',
      'inset(5.0327% 4.8178% 5.7155% 5.3643%)',
    ),
    items: [
      { accent: '+', caption: 'Claims processed daily', value: '2000' },
      { caption: 'Specialized AI agents', value: '3' },
      { caption: 'Claims per week to per day', value: '800 → 2K' },
    ],
    variant: 'list',
  },
  techStack: false,
};
