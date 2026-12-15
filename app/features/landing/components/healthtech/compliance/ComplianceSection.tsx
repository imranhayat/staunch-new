import { Appear } from '@/shared/motion/reveal';

import { COMPLIANCE_COPY } from '../../../healthtech-compliance-content';
import { ComplianceCards } from './ComplianceCards';
import { ComplianceStage } from './ComplianceStage';

const TITLE_ID = 'healthtech-compliance-title';

export function ComplianceSection() {
  return (
    <section
      aria-labelledby={TITLE_ID}
      className="relative isolate overflow-hidden bg-linear-to-b from-black to-primary-950 pb-20 text-fg-inverse md:pb-38"
      id="healthtech-compliance"
    >
      <div
        aria-hidden
        className="absolute -bottom-20 -left-1/6 -z-10 h-233 w-4/5 rotate-[21deg] rounded-full bg-primary-a30 blur-8xl"
      />
      <ComplianceStage />
      <div className="mx-auto flex max-w-165 flex-col items-center gap-3 px-6 text-center md:mt-19">
        <Appear
          as="h2"
          className="font-display text-display-sm font-medium md:text-display-lg"
          id={TITLE_ID}
          preset="lift"
          trigger="in-view"
        >
          {COMPLIANCE_COPY.title}
        </Appear>
        <Appear
          as="p"
          className="text-heading-sm font-medium text-white-a60"
          delay={0.08}
          preset="lift"
          trigger="in-view"
        >
          {COMPLIANCE_COPY.description}
        </Appear>
      </div>
      <div className="mt-12 md:mt-22">
        <ComplianceCards />
      </div>
    </section>
  );
}
