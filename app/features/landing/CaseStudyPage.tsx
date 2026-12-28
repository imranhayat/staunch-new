import {
  CaseHeroBanner,
  CaseHeroCard,
  CaseHeroMedia,
  ChallengePanels,
  ChallengeRows,
  IntegrationsSection,
  OverviewIntro,
  RelatedCaseStudies,
  ScreensMarquee,
  SolutionStory,
  StatsPanel,
  TechStackSection,
} from '@/shared/site/case-study';

import { ALL_CASES_HREF, RELATED_INTRO } from './case-study-content/related';
import { BLIV_TECH_STACK } from './case-study-content/tech-stack';
import type { CaseStudyContent } from './case-study-content/types';
import { HomebldrLogo } from './components/case-study/HomebldrLogo';

const ABOUT_HREF = '/company';

function Hero({ study }: { study: CaseStudyContent }) {
  const { hero } = study;

  if (hero.kind === 'card') {
    return (
      <>
        <CaseHeroCard
          blurb={hero.blurb}
          chips={hero.chips}
          image={hero.image}
          logo={<HomebldrLogo />}
          subtitle={hero.subtitle}
          title={hero.title}
        />
        <CaseHeroMedia className="mt-15" image={hero.feature} />
      </>
    );
  }

  const { summary } = hero;

  return (
    <>
      <CaseHeroBanner
        blurb={hero.blurb}
        blurbClassName={hero.blurbClassName}
        blurClassName={hero.blurClassName}
        brandLogo={hero.brandLogo}
        chips={hero.chips}
        className={hero.className}
        image={hero.image}
        imageClassName={hero.imageClassName}
        overlayClassName={hero.overlayClassName}
        overlayImage={hero.overlayImage}
        subtitle={hero.subtitle}
        subtitleClassName={hero.subtitleClassName}
        textClassName={hero.textClassName}
        summary={
          summary && {
            children: (
              <>
                {summary.before}
                <span className={summary.markClassName}>{summary.mark}</span>
                {summary.after}
              </>
            ),
            className: summary.className,
            logo: summary.logo,
            logoClassName: summary.logoClassName,
            textClassName: summary.textClassName,
          }
        }
        title={hero.title}
        titleClassName={hero.titleClassName}
      />
      <CaseHeroMedia
        frameClassName={hero.featureFrameClassName ?? 'aspect-[3/2]'}
        image={hero.feature}
        video={hero.video}
        videoClassName={hero.videoClassName}
      />
    </>
  );
}

function Challenge({ study }: { study: CaseStudyContent }) {
  const { challenge } = study;

  return challenge.kind === 'rows' ? (
    <ChallengeRows
      frame={challenge.frame}
      headingClassName={challenge.headingClassName}
      intro={challenge.intro}
      leadColor={challenge.leadColor}
      rows={challenge.rows}
    />
  ) : (
    <ChallengePanels intro={challenge.intro} panels={challenge.panels} />
  );
}

/** One case study: hero, overview, screens, challenge, solution, optional integrations and tech stack, related work. */
export function CaseStudyPage({ study }: { study: CaseStudyContent }) {
  const { integrations, overview, screens, solution, stats } = study;

  return (
    <main className="bg-white dark:bg-neutral-2200">
      <Hero study={study} />
      <OverviewIntro
        headline={overview.headline}
        label={overview.label}
        paragraphs={overview.paragraphs}
        softFrom={overview.softFrom}
        variant={study.hero.kind === 'card' ? 'compact' : 'editorial'}
      />
      <StatsPanel
        aboutHref={ABOUT_HREF}
        accentClassName={study.accentClassName}
        fullFrame={stats.fullFrame}
        image={stats.image}
        imageHeight={stats.imageHeight}
        stats={stats.items}
        variant={stats.variant}
      />
      <ScreensMarquee
        durationSeconds={screens.durationSeconds}
        fit={screens.fit}
        images={screens.images}
        itemWidth={screens.itemWidth}
        pausable={screens.pausable}
        radiusClassName={screens.radiusClassName}
      />
      <Challenge study={study} />
      <SolutionStory
        className={integrations ? 'pb-0' : undefined}
        intro={solution.intro}
        markClassName={study.markClassName}
        mediaAspect={solution.mediaAspect}
        mediaShare={solution.mediaShare}
        scrollPerStep={solution.scrollPerStep}
        stageClassName={solution.stageClassName}
        headingClassName={solution.headingClassName}
        paragraphClassName={solution.paragraphClassName}
        titleClassName={solution.titleClassName}
        steps={solution.steps}
      />
      {integrations ? <IntegrationsSection {...integrations} /> : null}
      {study.techStack ? <TechStackSection items={BLIV_TECH_STACK} /> : null}
      <RelatedCaseStudies allHref={ALL_CASES_HREF} cases={study.related} intro={RELATED_INTRO} />
    </main>
  );
}
