import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Entrance } from '@/shared/motion/reveal/entrance';

import { CaseImg } from './CaseImg';
import type { CaseImage } from './types';

export type GlassSummaryProps = {
  logo: CaseImage;
  /** The one-line summary; wrap the product name in a `<span>` to tint it. */
  children: ReactNode;
  /** Width class of the pill on wide screens. */
  className?: string;
  logoClassName?: string;
  textClassName?: string;
};

/** Frosted pill at the bottom of the hero: the client logo above a one-line summary. Rises in after the hero copy. */
export function GlassSummary({
  children,
  className,
  logo,
  logoClassName,
  textClassName,
}: GlassSummaryProps) {
  return (
    <Entrance
      className={cn(
        'relative z-[2] mt-auto mr-auto mb-[27px] ml-auto w-[min(1070px,calc(100%-28px))] min-[900px]:absolute min-[900px]:right-0 min-[900px]:bottom-[27px] min-[900px]:left-0 min-[900px]:m-auto min-[900px]:mt-0 min-[900px]:mb-0 rounded-[32px] border border-site-cs-glass-stroke bg-linear-[135deg,var(--color-site-cs-glass-from)_50%,var(--color-site-cs-glass-to)_100%] px-7 pt-[22px] pb-5 text-center shadow-site-cs-glass backdrop-blur-[24px] backdrop-saturate-[1.6]',
        className,
      )}
      delayMs={200}
      kind="rise"
    >
      <div className="mb-3 flex justify-center">
        <CaseImg
          className={cn('block h-[39px] w-auto min-[900px]:h-[52px]', logoClassName)}
          image={logo}
          priority
        />
      </div>
      <p
        className={cn(
          'm-0 text-[clamp(18px,2vw,28px)] leading-[1.25] tracking-[-0.02em] text-site-cs-summary-ink',
          textClassName,
        )}
      >
        {children}
      </p>
    </Entrance>
  );
}
