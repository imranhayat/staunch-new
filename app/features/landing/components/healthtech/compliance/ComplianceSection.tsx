import { useMediaQuery } from '@/shared/motion/hooks';
import { ScrollFolderDrop } from '@/shared/motion/scroll';

import { COMPLIANCE_BADGES, COMPLIANCE_COPY } from '../../../healthtech-compliance-content';
import { ComplianceCards } from './ComplianceCards';

const TITLE_ID = 'healthtech-compliance-title';
/** On phones the badges are small and sit near the top, so the camera starts lower on the drawing and the empty sky above them is trimmed. */
const PHONE_CAMERA = { end: 1400, start: 1200 } as const;

export function ComplianceSection() {
  const phone = useMediaQuery('(max-width: 700px)');

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-primary-950 pb-20 text-fg-inverse md:pb-38"
      id="healthtech-compliance"
    >
      <ScrollFolderDrop camera={phone ? PHONE_CAMERA : undefined} items={COMPLIANCE_BADGES}>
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
      {/* On phones the pinned stage is a full screen tall and its text ends a fixed distance below the middle of the screen (about 200px at 320 wide), so the cards are pulled up to sit just under it. */}
      <div className="relative max-md:mt-[calc(--spacing(57)-50svh)] md:mt-22">
        <ComplianceCards />
      </div>
    </section>
  );
}
