import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import type { CaseImage } from '@/shared/site/case-study';
import {
  CaseHeroBanner,
  CaseHeroCard,
  CaseHeroMedia,
  OverviewIntro,
  ScreensMarquee,
  StatsPanel,
} from '@/shared/site/case-study';
import { CLIENT_LOGOS } from '@/shared/site/logos/clients';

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
        description="CaseHeroBanner: picture, wash overlay, chips, name, one-liner and a frosted summary pill (GlassSummary). Props: image, brandLogo, overlayImage, blurClassName, overlayClassName, chips, title, subtitle, blurb, summary."
        title="case-hero-banner"
        contentClassName={OPEN_FRAME}
      >
        <CaseHeroBanner
          blurb="Automated clinical intake, intelligent provider matching and a seamless patient portal."
          blurbClassName="text-white"
          chips={[{ active: true, label: 'Healthtech' }, { label: '50+ care providers' }]}
          image={image('bliv/hero', 2400, 1542, 'Bliv bottles')}
          overlayClassName="bg-linear-to-r from-info-1000-a82 via-info-900-a60 via-30% to-info-650-a00 to-62%"
          subtitle="GLP-1 & obesity care platform"
          subtitleClassName="text-info-250"
          summary={{
            children: 'Built Bliv, an end-to-end telehealth platform.',
            logo: image('bliv/logo', 388, 206, 'Bliv'),
          }}
          title="Bliv"
          titleClassName="text-white"
        />
      </Example>

      <Example
        description="CaseHeroBanner with an overlayImage (decorative dark panel stretched over the picture, under the wash), a brandLogo at the top left on wide screens and a lighter glass pill (summary.className)."
        title="case-hero-banner-overlay"
        contentClassName={OPEN_FRAME}
      >
        <CaseHeroBanner
          blurb="A multi-tenant pharmacy platform covering patient onboarding, prescriptions, treatment plans, and order fulfillment."
          blurbClassName="text-white"
          brandLogo={{ alt: 'Safer Health', ...CLIENT_LOGOS.saferhealthReverse }}
          chips={[{ active: true, label: 'Healthtech' }, { label: 'Increased pharmacy sales' }]}
          className="900:aspect-[1318/825]"
          image={{
            ...image('saferhealth/hero', 1318, 825, 'Safer Health admin screen on a monitor'),
            position: '100% 100%',
          }}
          overlayImage={image('saferhealth/hero-overlay', 1318, 825, '')}
          subtitle="Pharmacy partner"
          subtitleClassName="text-white-a70"
          summary={{
            children: (
              <>
                One platform for{' '}
                <span className="text-primary-150">providers, pharmacies and patients</span>.
              </>
            ),
            className:
              'border-white-a40 bg-linear-[135deg,var(--color-white-a25),var(--color-white-a10)]',
            logo: { alt: 'Safer Health', ...CLIENT_LOGOS.saferhealthReverse },
            textClassName: 'text-white',
          }}
          textClassName="900:top-auto 900:bottom-47.5 900:translate-y-0"
          title="Safer Health"
          titleClassName="font-medium text-white"
        />
      </Example>

      <Example
        description="CaseHeroMedia under the hero: looping product video (video-loop). videoClassName switches the video to object-contain with a fade mask, so a 4:3 film sits centred on black and melts into the page; frameClassName sets the ratio."
        title="case-hero-media-fade"
        contentClassName={OPEN_FRAME}
      >
        <CaseHeroMedia
          frameClassName="aspect-[4/3] bg-black dark:bg-black 900:aspect-[1440/836]"
          video={{
            label: 'Safer Health admin dashboard shown on a laptop',
            poster: '/images/case-studies/saferhealth/hero-poster.webp',
            src: '/videos/case-studies/saferhealth/hero.mp4',
          }}
          videoClassName="object-cover 900:object-contain 900:mask-[linear-gradient(to_right,transparent_11.3%,black_23.6%,black_76.4%,transparent_88.7%),linear-gradient(to_bottom,black_86%,transparent)] 900:mask-intersect"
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
          logo={<span className="font-display text-heading-lg text-brand-homebldr">Homebldr</span>}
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
          accentClassName="text-brand-bliv"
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
        <ScreensMarquee durationSeconds={30} images={SCREENS} radiusClassName="rounded-lg" />
      </Example>
    </ComponentSection>
  );
}
