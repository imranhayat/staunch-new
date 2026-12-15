import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import type { CaseImage } from '@/shared/site/case-study';
import {
  ChallengePanels,
  ChallengeRows,
  IntegrationsSection,
  RelatedCaseStudies,
  SolutionStory,
  TechLogoImage,
  TechStackSection,
} from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

const OPEN_FRAME = 'overflow-visible';

const image = (path: string, width: number, height: number, alt: string): CaseImage => ({
  alt,
  height,
  src: `/images/case-studies/${path}.webp`,
  width,
});

const ROWS = [
  { body: 'Third-party forms caused patient drop-offs.', n: 1, lead: 'Clunky intake forms:' },
  { body: 'Manual provider matching resulted in delays.', n: 2, lead: 'Manual assignments:' },
  { body: 'Multiple apps created confusion.', n: 3, lead: 'Fragmented workflows:' },
].map(({ body, lead, n }) => ({
  body,
  image: image(`bliv/challenge-${n}`, 736, 981, lead),
  lead,
}));

const PANELS = [
  { n: 1, title: 'Slow financing decisions' },
  { n: 4, title: 'Limited partner opportunities' },
  { n: 5, title: 'Cost of repeat financing' },
].map(({ n, title }) => ({
  image: image(`homebldr/challenge-${n}`, 1000, 667, ''),
  text: 'Traditional financing processes could delay deals.',
  title,
}));

const STEPS = [1, 2, 3].map((n) => ({
  copy: { after: ' in one place.', before: 'Everything the team needs ', mark: `step ${n}` },
  id: `step-${n}`,
  media: { image: image(`bliv/solution-${n}`, 1308, 684, `Step ${n}`), kind: 'image' as const },
  title: `Solution step ${n}`,
}));

const GROUP = {
  items: [
    {
      description: 'E-prescribing and prescriber NPI verification.',
      id: 'dosespot',
      title: 'DoseSpot',
    },
    { description: 'Payment processing.', id: 'stripe', title: 'Stripe' },
  ],
  title: 'Integrations',
};

const RELATED = [
  {
    category: 'Ed Tech',
    cover: image('shared/stellar-gre-cover', 1352, 992, 'Stellar GRE'),
    href: '/case-studies/stellargre',
    logo: image('shared/stellar-gre-logo', 88, 88, 'Stellar GRE logo'),
    name: 'Stellar GRE',
    summary: 'Designing an empirically validated GRE prep platform',
  },
  {
    category: 'Health Tech',
    cover: image('shared/parafrugal-cover', 1522, 1150, 'Parafrugal'),
    href: '/case-studies/parafrugal',
    logo: image('shared/parafrugal-logo', 88, 88, 'Parafrugal logo'),
    name: 'Parafrugal',
    summary: 'An advanced rental platform designed to streamline',
  },
];

export function CaseStudyStorySection() {
  return (
    <ComponentSection
      description="The story blocks of the case study pages: challenge, solution, integrations, tech stack and related work."
      id="case-study-story"
      title="Case study: challenge, solution and more"
    >
      <Example
        description="ChallengeRows: pinned numbered list; rows fill word by word and the picture follows (scroll-rows). Frames: landscape, portrait."
        title="challenge-rows"
        contentClassName={OPEN_FRAME}
      >
        <ChallengeRows
          intro="Workflows created friction across onboarding and coordination."
          rows={ROWS}
        />
      </Example>

      <Example
        description="ChallengePanels: pinned accordion of tall panels; scroll or click opens one (panel-accordion)."
        title="challenge-panels"
        contentClassName={OPEN_FRAME}
      >
        <ChallengePanels
          intro="Financing was slow, rigid, and difficult to access."
          panels={PANELS}
        />
      </Example>

      <Example
        description="SolutionStory: pinned steps with clip-path picture reveal, copy swap and progress bar (pinned-story). Media kinds: image, video, pair, flow."
        title="solution-story"
        contentClassName={OPEN_FRAME}
      >
        <SolutionStory
          intro="An end-to-end platform connecting patients, providers and pharmacies."
          markClassName="bg-site-cs-bliv text-site-bg-light"
          mediaAspect={1.6}
          scrollPerStep={300}
          steps={STEPS}
        />
      </Example>

      <Example
        description="IntegrationsSection: sticky intro with counts and grouped connected cards (connected-cards)."
        title="integrations-section"
        contentClassName={OPEN_FRAME}
      >
        <IntegrationsSection
          counts={[{ label: 'integrations', value: '2' }]}
          groups={[GROUP]}
          intro="Partner pharmacies and payment solutions integrated into one experience."
          pill="Section 05"
          title="Integrations"
        />
      </Example>

      <Example
        description="TechStackSection: dark panel with a row of glowing tiles (tech-tile)."
        title="tech-stack-section"
        contentClassName={OPEN_FRAME}
      >
        <TechStackSection
          items={[
            {
              glow: 'var(--color-site-cs-tile-react)',
              icon: <TechLogoImage asset={TECH_LOGOS.react} name="React" />,
              name: 'React',
              category: 'Frontend',
            },
            {
              glow: 'var(--color-site-cs-tile-aws)',
              icon: <TechLogoImage asset={TECH_LOGOS.aws} name="AWS" />,
              name: 'AWS',
              category: 'Cloud',
            },
          ]}
        />
      </Example>

      <Example
        description="RelatedCaseStudies: 'More Case Study.' block with two cards that zoom on hover."
        title="related-case-studies"
        contentClassName={OPEN_FRAME}
      >
        <RelatedCaseStudies
          allHref="/industries"
          cases={RELATED}
          intro="More work from our team."
        />
      </Example>
    </ComponentSection>
  );
}
