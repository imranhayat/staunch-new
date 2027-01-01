import { CtaButton } from '@/shared/motion/button';

import { ALL_CASES_HREF } from '../../../case-study-content/related';
import { WEB_APP_CASES, WEB_APP_CASES_COPY } from '../../../webapp-cases-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

/** "Web Apps We Have Built": two buttons under the heading, then the case study stack. */
export function WebAppCasesSection() {
  return (
    <PageCasesSection
      serviceLayout
      actions={
        <>
          <CtaButton
            compact
            href={WEB_APP_CASES_COPY.primaryCta.href}
            size="lg"
            variant="site-primary"
          >
            {WEB_APP_CASES_COPY.primaryCta.label}
          </CtaButton>
          <CtaButton compact href={ALL_CASES_HREF} size="lg" variant="site-soft">
            {WEB_APP_CASES_COPY.allCta.label}
          </CtaButton>
        </>
      }
      cases={WEB_APP_CASES}
      id={WEB_APP_CASES_COPY.id}
      title={WEB_APP_CASES_COPY.title}
    />
  );
}
