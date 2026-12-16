import { SquaresFourIcon } from '@phosphor-icons/react/SquaresFour';

import { CtaButton } from '@/shared/motion/button';
import { Appear } from '@/shared/motion/reveal';

import { AI_CAPABILITIES_COPY } from '../../../ai-capabilities-content';

export const CAPABILITIES_TITLE_ID = 'ai-capabilities-title';

const { cta, eyebrow } = AI_CAPABILITIES_COPY;

export function CapabilitiesHeader() {
  return (
    <div className="relative z-10 mx-auto flex flex-col items-center px-4 text-center">
      <Appear className="flex items-center gap-2.5" preset="fade">
        <span className="grid size-7 place-items-center rounded-sm bg-primary-150 text-neutral-1700">
          <SquaresFourIcon aria-hidden size={14} weight="regular" />
        </span>
        <h2
          className="font-label text-body-base font-medium tracking-wider text-neutral-1700 uppercase"
          id={CAPABILITIES_TITLE_ID}
        >
          {eyebrow}
        </h2>
      </Appear>
      <Appear className="mt-7" delay={0.08} preset="lift">
        <CtaButton
          className="text-body-lg [--_bg:var(--color-neutral-2200)] [--_fg:var(--color-white)] [--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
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
