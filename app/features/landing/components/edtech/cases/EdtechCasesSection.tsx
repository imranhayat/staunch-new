import { EDTECH_CASES_COPY, EDTECH_PAGE_CASES } from '../../../edtech-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

export function EdtechCasesSection() {
  return (
    <PageCasesSection
      cases={EDTECH_PAGE_CASES}
      id="edtech-case-studies"
      title={EDTECH_CASES_COPY.title}
    />
  );
}
