import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import type { CaseImage } from '@/shared/site/case-study';
import {
  CaseHeroBanner,
  CaseHeroCard,
  OverviewIntro,
  ScreensMarquee,
  StatsPanel,
} from '@/shared/site/case-study';

const OPEN_FRAME = 'overflow-visible';

const image = (path: string, width: number, height: number, alt: string): CaseImage => ({
  alt,
  height,
  src: `/images/case-studies/${path}.webp`,
  width,
});

const SCREENS = [
  image('bliv/screen-mobile-app', 850, 1026, 'Mobile app'),
  image('bliv/screen-patient-portal', 850, 1026, 'Patient portal'),
  image('bliv/screen-provider-portal', 769, 1026, 'Provider portal'),
];

export function CaseStudyHeroSection() {
  return (
    <ComponentSection
      description="Shared page blocks of the case study pages: heroes, overview, stats and the screens strip. Pages feed them typed content."
      id="case-study-hero"
      title="Case study: hero and overview"
    >
      <Example
        description="CaseHeroBanner: picture, wash overlay, chips, name, one-liner and a frosted summary pill (GlassSummary). Props: image, overlayClassName, chips, title, subtitle, blurb, summary."
        title="case-hero-banner"
        contentClassName={OPEN_FRAME}
      >
        <CaseHeroBanner
          blurb="Automated clinical intake, intelligent provider matching and a seamless patient portal."
          blurbClassName="text-site-bg-light"
          chips={[{ active: true, label: 'Healthtech' }, { label: '50+ care providers' }]}
          image={image('bliv/hero', 2400, 1542, 'Bliv bottles')}
          overlayClassName="bg-linear-to-r from-site-cs-bliv-wash-from via-site-cs-bliv-wash-mid via-30% to-site-cs-bliv-wash-to to-62%"
          subtitle="GLP-1 & obesity care platform"
          subtitleClassName="text-site-cs-bliv-subtitle"
          summary={{
            children: 'Built Bliv, an end-to-end telehealth platform.',
            logo: image('bliv/logo', 388, 206, 'Bliv'),
          }}
          title="Bliv"
          titleClassName="text-site-bg-light"
        />
      </Example>

      <Example
        description="CaseHeroCard: rounded card hero with a client logo, chips, name, one-liner and blurb."
        title="case-hero-card"
        contentClassName={OPEN_FRAME}
      >
        <CaseHeroCard
          blurb="Helping investors compare opportunities with AI-powered property analysis."
          chips={[{ active: true, label: 'Proptech' }, { label: '100+ countries' }]}
          image={image('homebldr/hero', 1318, 825, 'Homebldr tablet')}
          logo={<span className="font-site-heading text-2xl text-site-cs-homebldr">Homebldr</span>}
          subtitle="From Property Data to Smarter Investments"
          title="Homebldr"
        />
      </Example>

      <Example
        description="OverviewIntro: word-fill statement in two tones (scroll-fill-text with softFrom) plus label and copy. Variants: editorial, compact."
        title="overview-intro"
        contentClassName={OPEN_FRAME}
      >
        <OverviewIntro
          headline="Product design and engineering for Bliv, simplifying the way patients, providers and pharmacies connect for GLP-1 care."
          label="overview"
          paragraphs={[
            'Bliv is a US-based telehealth platform specializing in GLP-1 weight management.',
          ]}
          softFrom={8}
        />
      </Example>

      <Example
        description="StatsPanel: stats beside a picture with a rolling 'More about us' link. Variants: list (one white card) and tiles (grey tray)."
        title="stats-panel"
        contentClassName={OPEN_FRAME}
      >
        <StatsPanel
          aboutHref="/company"
          accentClassName="text-site-cs-bliv"
          image={image('bliv/overview', 1400, 951, 'Overview')}
          stats={[
            { accent: '+', caption: 'Patients served', value: '30K' },
            { accent: 'Hours', accentKind: 'word', caption: 'Review turnaround', value: '24' },
            { caption: 'States served', value: '50' },
          ]}
        />
      </Example>

      <Example
        description="ScreensMarquee: endless strip of product screens (marquee), pauses on hover, each screen zooms (hover-zoom)."
        title="screens-marquee"
      >
        <ScreensMarquee durationSeconds={30} images={SCREENS} radiusClassName="rounded-[16px]" />
      </Example>
    </ComponentSection>
  );
}
