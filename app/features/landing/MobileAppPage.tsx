import { EngagementSection } from '@/shared/site/engagement';

import { ENGAGEMENT_COPY } from './company-content';
import { FaqSection } from './components/faq/FaqSection';
import { LogoWall } from './components/LogoWall';
import { MobileCasesSection } from './components/mobile/cases/MobileCasesSection';
import { MobileResults } from './components/mobile/cta/MobileResults';
import { MobileHeroSection } from './components/mobile/hero/MobileHeroSection';
import { PinnedProcessSection } from './components/process/PinnedProcessSection';
import { MOBILE_ENGAGEMENT } from './mobile-content';

const COPY = { ...ENGAGEMENT_COPY, ...MOBILE_ENGAGEMENT };

export function MobileAppPage() {
  return (
    <>
      <MobileHeroSection />
      <LogoWall className="pt-(--section-gap) pb-0" compact />
      <MobileResults />
      <PinnedProcessSection id="mobile-process" subject="mobile app" />
      <MobileCasesSection />
      <EngagementSection className="py-(--section-gap)" copy={COPY} />
      <FaqSection category="mobile-app" />
    </>
  );
}
