import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { EngagementSection } from '@/shared/site/engagement';
import { type OutcomeStat, OutcomeStatsSection } from '@/shared/site/outcome-stats';
import { type StoryChapter, StorySection } from '@/shared/site/story';

const OPEN_FRAME = 'overflow-visible';
const SCROLL_FRAME = 'overflow-x-auto';
const IMAGES = '/images/about';

const STATS: readonly OutcomeStat[] = [
  {
    accent: 'violet',
    chart: 'area',
    chartLabel: 'Rising area chart',
    label: 'Successful projects delivered',
    suffix: '',
    title: 'Projects',
    value: 50,
  },
  {
    accent: 'blue',
    chart: 'wave',
    chartLabel: 'Wave chart',
    label: 'Years of engineering experience',
    title: 'Experience',
    value: 9,
  },
  {
    accent: 'orange',
    chart: 'curve',
    chartLabel: 'Climbing curve',
    label: 'Raised by our clients',
    prefix: '$',
    suffix: 'M',
    title: 'Funding',
    value: 50,
  },
  {
    accent: 'magenta',
    chart: 'bars',
    chartLabel: 'Growing bars',
    label: 'Products shipped',
    title: 'Products',
    value: 15,
  },
  {
    accent: 'violet',
    chart: 'area',
    chartLabel: 'Rising area chart',
    label: 'Patients served annually',
    suffix: 'K',
    title: 'Patients',
    value: 100,
  },
];

const CHAPTERS: readonly StoryChapter[] = [
  ['2017', 'One person, one laptop', { kind: 'photo', src: `${IMAGES}/summit.webp` }, 'deep'],
  ['2020', 'We kept shipping', { kind: 'photo', src: `${IMAGES}/client.webp` }, 'dark'],
  ['2022', 'All in on healthcare', { kind: 'glow' }, 'bright'],
  ['2024', 'Part of our clients’ teams', { kind: 'photo', src: `${IMAGES}/bliv.webp` }, 'deep'],
  ['2026', 'The work speaks', { kind: 'photo', src: `${IMAGES}/talk.webp` }, 'deep'],
  ['Today', 'Still going', { kind: 'hatch' }, 'bright'],
].map(([year, title, cover, spine]) => ({
  cover,
  spine,
  tags: 'Chapter tag · Another tag',
  text: 'One short paragraph about what happened in this chapter of the story.',
  title,
  year,
})) as StoryChapter[];

const STORY_COPY = {
  action: { close: 'Back to the ring', open: 'Open the chapters' },
  description: 'Six books orbit a ring; open them to read each chapter.',
  id: 'demo-story',
  lead: 'Our',
  tail: 'story',
} as const;

const ENGAGEMENT_COPY = {
  accent: 'models',
  lead: 'Engagement',
  models: [
    { text: 'Clear requirements, deliverables and budget.', title: 'Fixed Cost' },
    { text: 'Extra developers beside your team.', title: 'Staff Augmentation' },
    { text: 'Requirements that evolve along the way.', title: 'Time & Material' },
  ],
} as const;

export function SiteSectionsSection() {
  return (
    <ComponentSection
      description="Whole-page marketing sections with their own motion (About, AI and home pages). Pages feed them typed content; they live in shared/site."
      id="site-sections"
      title="Site sections: outcomes, story, engagement"
    >
      <Example
        description="OutcomeStatsSection layout 'grid': four cards side by side from 1280px, below that the cards scroll on their own as a full-width marquee (marquee, pause on hover). Cards count up and draw their chart when seen. Props: copy (lead, accent, id), stats, layout."
        title="outcome-stats-grid"
        contentClassName={OPEN_FRAME}
      >
        <OutcomeStatsSection
          copy={{ accent: 'Measurable Outcomes', id: 'demo-outcomes-grid', lead: 'Engineered AI' }}
          stats={STATS.slice(0, 4)}
        />
      </Example>

      <Example
        description="OutcomeStatsSection layout 'row': five cards at full size, 308px with 24px gaps, in a 1636px container from 1684px up; the marquee runs below that. Under reduced motion the cards sit in a swipeable row. The frame scrolls sideways when the page is narrower than the section."
        title="outcome-stats-row"
        contentClassName={SCROLL_FRAME}
      >
        <OutcomeStatsSection
          copy={{
            accent: 'Measurable Outcomes',
            id: 'demo-outcomes-row',
            lead: 'Engineering Partner,',
          }}
          layout="row"
          stats={STATS}
        />
      </Example>

      <Example
        description="StorySection: books orbit an ellipse (orbit-ring); the button settles six chapter books on their spots, and a click opens one (CSS 3D page turn). Below 900px the chapters read as a list. Props: chapters (year, title, cover, spine, text, tags), copy."
        title="story-section"
        contentClassName={OPEN_FRAME}
      >
        <StorySection chapters={CHAPTERS} copy={STORY_COPY} />
      </Example>

      <Example
        description="EngagementSection: a diagram of three engagement models whose art pulses while the section is on screen (fixed-cost blocks, team cubes, evolving tiles). Below 900px each model gets its own column diagram. Props: copy (lead, accent, models)."
        title="engagement-section"
        contentClassName={OPEN_FRAME}
      >
        <EngagementSection copy={ENGAGEMENT_COPY} />
      </Example>
    </ComponentSection>
  );
}
