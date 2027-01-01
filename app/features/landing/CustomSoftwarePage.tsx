import { EngagementSection } from '@/shared/site/engagement';

import { ENGAGEMENT_COPY } from './company-content';
import { CustomSoftwareCasesSection } from './components/custom-software/cases/CustomSoftwareCasesSection';
import { CustomSoftwareResults } from './components/custom-software/CustomSoftwareResults';
import { CustomSoftwareHero } from './components/custom-software/hero/CustomSoftwareHero';
import { FaqSection } from './components/faq/FaqSection';
import { LogoWall } from './components/LogoWall';
import { PinnedProcessSection } from './components/process/PinnedProcessSection';
import { CUSTOM_SOFTWARE_ENGAGEMENT } from './custom-software-content';

const COPY = { ...ENGAGEMENT_COPY, ...CUSTOM_SOFTWARE_ENGAGEMENT };

export function CustomSoftwarePage() {
  return (
    <>
      <CustomSoftwareHero />
      <LogoWall className="pt-(--section-gap) pb-0" compact />
      <CustomSoftwareResults />
      <PinnedProcessSection id="custom-software-process" subject="software" />
      <CustomSoftwareCasesSection />
      <EngagementSection className="py-(--section-gap)" copy={COPY} />
      <FaqSection category="custom-software" />
    </>
  );
}
