import { EngagementSection } from '@/shared/site/engagement';
import { OutcomeStatsSection } from '@/shared/site/outcome-stats';
import { StorySection } from '@/shared/site/story';

import { COMPANY_CTA, COMPANY_STATS, COMPANY_STATS_COPY, ENGAGEMENT_COPY } from './company-content';
import { STORY_CHAPTERS, STORY_COPY } from './company-story-content';
import { CompanyHero } from './components/company/CompanyHero';
import { CompanyIntro } from './components/company/CompanyIntro';
import { ValuesSection } from './components/company/ValuesSection';
import { CtaBanner } from './components/cta/CtaBanner';
import { LogoWall } from './components/LogoWall';
import { TeamCarousel } from './components/team/TeamCarousel';

export function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <CompanyIntro />
      <LogoWall className="pt-(--section-gap) pb-0" compact />
      <OutcomeStatsSection
        className="pt-(--section-gap) pb-0 md:pb-0"
        copy={COMPANY_STATS_COPY}
        layout="row"
        stats={COMPANY_STATS}
      />
      <ValuesSection />
      <StorySection
        chapters={STORY_CHAPTERS}
        className="pt-(--section-gap) pb-0"
        copy={STORY_COPY}
      />
      <EngagementSection className="py-(--section-gap)" copy={ENGAGEMENT_COPY} />
      <TeamCarousel />
      <div className="bg-white py-(--section-gap) dark:bg-neutral-2200">
        <CtaBanner copy={COMPANY_CTA} />
      </div>
    </>
  );
}
