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
        <span className="grid size-7 place-items-center rounded-sm bg-site-ai-caps-chip text-site-ai-caps-navy">
          <SquaresFourIcon aria-hidden size={14} weight="regular" />
        </span>
        <p className="font-site-mono text-site-label-sm font-medium tracking-[0.84px] text-site-ai-caps-navy uppercase">
          {eyebrow}
        </p>
      </Appear>
      <Appear delay={0.08} preset="lift">
        <h2
          className="mt-3 font-site-heading text-site-heading-lg font-normal tracking-[-0.034em] text-site-ai-caps-navy md:text-site-display-sm lg:text-site-display"
          id={CAPABILITIES_TITLE_ID}
        >
          {title[0]}
          <br />
          {title[1]}
        </h2>
      </Appear>
      <Appear className="mt-[26px]" delay={0.16} preset="lift">
        <CtaButton
          className="text-site-label [--_bg:var(--color-site-text-dark)] [--_fg:var(--color-site-bg-light)] [--_h:48px] [--_px:24px]"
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
