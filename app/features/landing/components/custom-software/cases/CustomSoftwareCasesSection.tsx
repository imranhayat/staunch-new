import { CtaButton } from '@/shared/motion/button';

import { ALL_CASES_HREF } from '../../../case-study-content/related';
import { CUSTOM_SOFTWARE_CASES_COPY } from '../../../custom-software-content';
import { WEB_APP_CASES } from '../../../webapp-cases-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

const CASES = WEB_APP_CASES.slice(0, 4);

/** "Products We Have Delivered": two buttons under the heading, then the first four web app case cards. */
export function CustomSoftwareCasesSection() {
  return (
    <PageCasesSection
      serviceLayout
      actions={
        <>
          <CtaButton
            compact
            href={CUSTOM_SOFTWARE_CASES_COPY.primaryCta.href}
            size="lg"
            variant="site-primary"
          >
            {CUSTOM_SOFTWARE_CASES_COPY.primaryCta.label}
          </CtaButton>
          <CtaButton compact href={ALL_CASES_HREF} size="lg" variant="site-soft">
            {CUSTOM_SOFTWARE_CASES_COPY.allCta.label}
          </CtaButton>
        </>
      }
      cases={CASES}
      id={CUSTOM_SOFTWARE_CASES_COPY.id}
      title={CUSTOM_SOFTWARE_CASES_COPY.title}
    />
  );
}
