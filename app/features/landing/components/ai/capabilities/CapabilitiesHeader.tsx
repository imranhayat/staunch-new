import { SquaresFourIcon } from '@phosphor-icons/react/SquaresFour';

import { CtaButton } from '@/shared/motion/button';
import { Appear } from '@/shared/motion/reveal';

import { AI_CAPABILITIES_COPY } from '../../../ai-capabilities-content';

export const CAPABILITIES_TITLE_ID = 'ai-capabilities-title';

const { cta, eyebrow, title } = AI_CAPABILITIES_COPY;

export function CapabilitiesHeader() {
  return (
    <div className="relative z-10 mx-auto flex flex-col items-center px-4 text-center">
      <Appear className="flex items-center gap-2.5" preset="fade">
        <span className="grid size-7 place-items-center rounded-sm bg-primary-150 text-neutral-1700">
          <SquaresFourIcon aria-hidden size={14} weight="regular" />
        </span>
        <p className="font-label text-body-base font-medium tracking-wider text-neutral-1700 uppercase">
          {eyebrow}
        </p>
      </Appear>
      <Appear delay={0.08} preset="lift">
        <h2
          className="mt-3 font-display text-heading-xl font-normal tracking-[-0.034em] text-neutral-1700 md:text-display-md lg:text-display-lg"
          id={CAPABILITIES_TITLE_ID}
        >
          {title}
        </h2>
      </Appear>
      <Appear className="mt-7" delay={0.16} preset="lift">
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
