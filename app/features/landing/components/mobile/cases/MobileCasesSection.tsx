import { CtaButton } from '@/shared/motion/button';

import { ALL_CASES_HREF } from '../../../case-study-content/related';
import { MOBILE_CASES, MOBILE_CASES_COPY } from '../../../mobile-cases-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

/** "Our Mobile Builds": two buttons under the heading, then the four app cards, with store buttons where the app has them. */
export function MobileCasesSection() {
  return (
    <PageCasesSection
      serviceLayout
      actions={
        <>
          <CtaButton
            compact
            href={MOBILE_CASES_COPY.primaryCta.href}
            size="lg"
            variant="site-primary"
          >
            {MOBILE_CASES_COPY.primaryCta.label}
          </CtaButton>
          <CtaButton compact href={ALL_CASES_HREF} size="lg" variant="site-soft">
            {MOBILE_CASES_COPY.allCta.label}
          </CtaButton>
        </>
      }
      cases={MOBILE_CASES}
      id={MOBILE_CASES_COPY.id}
      title={MOBILE_CASES_COPY.title}
    />
  );
}
