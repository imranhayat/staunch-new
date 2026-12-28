import { PROPTECH_CASES_COPY, PROPTECH_PAGE_CASES } from '../../../proptech-content';
import { PageCasesSection } from '../../industry/PageCasesSection';

export function ProptechCasesSection() {
  return (
    <PageCasesSection
      cases={PROPTECH_PAGE_CASES}
      className="py-(--section-gap)"
      eyebrow={PROPTECH_CASES_COPY.eyebrow}
      id="proptech-case-studies"
      title={PROPTECH_CASES_COPY.title}
    />
  );
}
