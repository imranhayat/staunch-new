import { cn } from '@/shared/lib/utils';
import { useMediaQuery } from '@/shared/motion/hooks';
import { ScrollFolderDrop } from '@/shared/motion/scroll';
import { useReducedMotion } from '@/shared/ui/motion';

import { COMPLIANCE_BADGES, COMPLIANCE_COPY } from '../../../healthtech-compliance-content';
import { ComplianceCards } from './ComplianceCards';

const TITLE_ID = 'healthtech-compliance-title';
/** On phones the badges are small and sit near the top, so the camera starts lower on the drawing and the empty sky above them is trimmed. */
const PHONE_CAMERA = { end: 1400, start: 1200 } as const;

export function ComplianceSection() {
  const phone = useMediaQuery('(max-width: 700px)');
  const reduced = useReducedMotion();

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-x-clip bg-primary-950 pb-(--section-gap) text-white"
      id="healthtech-compliance"
    >
      <ScrollFolderDrop camera={phone ? PHONE_CAMERA : undefined} items={COMPLIANCE_BADGES}>
        <div className="-mx-6 px-(--page-gutter)">
          <div className="mx-auto flex max-w-165 flex-col items-center gap-3">
            <h2 className="m-0 text-h2 font-medium text-balance" id={TITLE_ID}>
              {COMPLIANCE_COPY.title}
            </h2>
            <p className="m-0 text-heading-sm font-medium text-balance text-white-a60">
              {COMPLIANCE_COPY.description}
            </p>
          </div>
        </div>
      </ScrollFolderDrop>
      {/* The title block takes the page margin instead of the stage's own padding. The pinned stage is a full screen tall and its text ends a fixed distance below the middle of the screen (about 200px below it, plus the camera's own drop, which scales with the screen), so the cards are pulled up to sit just under it, with a section gap on wide screens. Without the pin the stage is plain content and the cards follow it. */}
      <div
        className={cn(
          'relative px-(--page-gutter)',
          reduced
            ? 'mt-10 md:mt-22'
            : 'max-md:mt-[calc(--spacing(57)-50svh)] md:mt-[calc(min(100vw/14.4,100svh/9)+--spacing(47)-50svh)]',
        )}
      >
        <ComplianceCards />
      </div>
    </section>
  );
}
