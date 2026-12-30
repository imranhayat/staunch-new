// Staunch.Sections.<Name>: the sections the app's marketing pages are built from, one by one, so a
// designer can lay out a brand-new page from existing sections. Sections that need content
// props are bound to the content of the page that uses them; pass props to override.
// SiteNavbar and SiteFooter are the frame of every page board; they are not listed in the library.
import { type ComponentType, createElement } from 'react';

import { AI_STATS, AI_STATS_COPY } from '@/features/landing/ai-stats-content';
import { ENGAGEMENT_COPY } from '@/features/landing/company-content';
import { STORY_CHAPTERS, STORY_COPY } from '@/features/landing/company-story-content';
import { AiCapabilitiesSection } from '@/features/landing/components/ai/capabilities/AiCapabilitiesSection';
import { AiIndustrySection } from '@/features/landing/components/ai/industry/AiIndustrySection';
import { AiOpportunitiesSection } from '@/features/landing/components/ai/opportunities/AiOpportunitiesSection';
import { CompanyIntro } from '@/features/landing/components/company/CompanyIntro';
import { ValuesSection } from '@/features/landing/components/company/ValuesSection';
import { CtaBanner } from '@/features/landing/components/cta/CtaBanner';
import { EdtechServeSection } from '@/features/landing/components/edtech/serve/EdtechServeSection';
import { EdtechSolutionsSection } from '@/features/landing/components/edtech/solutions/EdtechSolutionsSection';
import { FaqSection } from '@/features/landing/components/faq/FaqSection';
import { FeaturedGrid } from '@/features/landing/components/featured/FeaturedGrid';
import { HealthtechCapabilitiesSection } from '@/features/landing/components/healthtech/capabilities/HealthtechCapabilitiesSection';
import { ComplianceSection } from '@/features/landing/components/healthtech/compliance/ComplianceSection';
import { HealthtechShowcaseSection } from '@/features/landing/components/healthtech/showcase/HealthtechShowcaseSection';
import { LogoWall } from '@/features/landing/components/LogoWall';
import { ProptechCasesSection } from '@/features/landing/components/proptech/cases/ProptechCasesSection';
import { ProptechSolutionsSection } from '@/features/landing/components/proptech/solutions/ProptechSolutionsSection';
import { WhyStaunchSection } from '@/features/landing/components/stats/WhyStaunchSection';
import { TeamCarousel } from '@/features/landing/components/team/TeamCarousel';
import { TestimonialsSection } from '@/features/landing/components/testimonials/TestimonialsSection';
import { SiteFooter } from '@/layouts/marketing/footer/SiteFooter';
import { SiteNavbar } from '@/layouts/marketing/SiteNavbar';
import { EngagementSection } from '@/shared/site/engagement';
import { OutcomeStatsSection } from '@/shared/site/outcome-stats';
import { StorySection } from '@/shared/site/story';

type AnyComponent = ComponentType<Record<string, unknown>>;

/** Binds default props to a section, which a caller's own props override. */
function bound(Section: unknown, defaults: Record<string, unknown>): AnyComponent {
  const Component = Section as AnyComponent;
  function Bound(props: Record<string, unknown>) {
    return createElement(Component, { ...defaults, ...props });
  }
  return Bound;
}

export const SECTIONS: Record<string, unknown> = {
  SiteNavbar,
  SiteFooter,
  LogoWall,
  WhyStaunchSection,
  FeaturedGrid,
  TestimonialsSection,
  CtaBanner,
  TeamCarousel,
  FaqSection,
  AiOpportunitiesSection,
  AiCapabilitiesSection,
  AiIndustrySection,
  HealthtechCapabilitiesSection,
  HealthtechShowcaseSection,
  ComplianceSection,
  EdtechSolutionsSection,
  EdtechServeSection,
  ProptechCasesSection,
  ProptechSolutionsSection,
  CompanyIntro,
  ValuesSection,
  OutcomeStatsSection: bound(OutcomeStatsSection, { copy: AI_STATS_COPY, stats: AI_STATS }),
  StorySection: bound(StorySection, { chapters: STORY_CHAPTERS, copy: STORY_COPY }),
  EngagementSection: bound(EngagementSection, { copy: ENGAGEMENT_COPY }),
};
