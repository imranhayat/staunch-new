import { CtaButton } from '@/shared/motion/button';
import { Appear } from '@/shared/motion/reveal';

import { AI_CAPABILITIES_COPY } from '../../../ai-capabilities-content';

export const CAPABILITIES_TITLE_ID = 'ai-capabilities-title';

const { cta, title } = AI_CAPABILITIES_COPY;

export function CapabilitiesHeader() {
  return (
    <div className="relative z-10 mx-auto flex flex-col items-center px-4 text-center">
      <Appear delay={0.08} preset="lift">
        <h2
          className="font-display text-heading-xl font-normal text-neutral-1700 dark:text-white md:text-display-md lg:text-display-lg"
          id={CAPABILITIES_TITLE_ID}
        >
          {title}
        </h2>
      </Appear>
      <Appear className="mt-7" delay={0.16} preset="lift">
        <CtaButton
          className="text-body-lg [--_bg:var(--color-neutral-2200)] [--_fg:var(--color-white)] [--_h:var(--size-control-lg)] [--_px:--spacing(6)] dark:[--_bg:var(--color-white)] dark:[--_fg:var(--color-neutral-2200)]"
          href={cta.href}
          size="md"
          variant="site-white"
        >
          {cta.label}
        </CtaButton>
      </Appear>
    </div>
  );
}
