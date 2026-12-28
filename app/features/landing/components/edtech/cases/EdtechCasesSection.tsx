import { EDTECH_CASES_COPY } from '../../../edtech-content';
import { EDTECH_CASES } from '../../../industry-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

export function EdtechCasesSection() {
  return (
    <PageCasesSection
      cases={EDTECH_CASES}
      className="py-(--section-gap)"
      id="edtech-case-studies"
      title={EDTECH_CASES_COPY.title}
    />
  );
}
