import { ScrollFolderDrop } from '@/shared/motion/scroll';

import { COMPLIANCE_BADGES, COMPLIANCE_COPY } from '../../../healthtech-compliance-content';
import { ComplianceCards } from './ComplianceCards';

const TITLE_ID = 'healthtech-compliance-title';

export function ComplianceSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-primary-950 pb-20 text-fg-inverse md:pb-38"
      id="healthtech-compliance"
    >
      <ScrollFolderDrop items={COMPLIANCE_BADGES}>
        <div className="mx-auto flex max-w-165 flex-col items-center gap-3">
          <h2
            className="m-0 font-display text-display-sm font-medium text-balance md:text-display-lg"
            id={TITLE_ID}
          >
            {COMPLIANCE_COPY.title}
          </h2>
          <p className="m-0 text-heading-sm font-medium text-balance text-white-a60">
            {COMPLIANCE_COPY.description}
          </p>
        </div>
      </ScrollFolderDrop>
      <div className="mt-12 md:mt-22">
        <ComplianceCards />
      </div>
    </section>
  );
}
