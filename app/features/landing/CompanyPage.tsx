import { COMPANY_CTA, COMPANY_STATS, COMPANY_STATS_COPY } from './company-content';
import { AiStatsSection } from './components/ai/stats/AiStatsSection';
import { CompanyHero } from './components/company/CompanyHero';
import { CompanyIntro } from './components/company/CompanyIntro';
import { EngagementSection } from './components/company/EngagementSection';
import { StorySection } from './components/company/StorySection';
import { ValuesSection } from './components/company/ValuesSection';
import { CtaBanner } from './components/cta/CtaBanner';
import { LogoWall } from './components/LogoWall';
import { TeamCarousel } from './components/team/TeamCarousel';

export function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <CompanyIntro />
      <LogoWall className="pt-4 pb-20 md:pb-28" compact />
      <AiStatsSection copy={COMPANY_STATS_COPY} layout="row" stats={COMPANY_STATS} />
      <ValuesSection />
      <StorySection />
      <EngagementSection />
      <TeamCarousel />
      <div className="bg-white pt-30 pb-16 dark:bg-neutral-2200">
        <CtaBanner copy={COMPANY_CTA} />
      </div>
    </>
  );
}
