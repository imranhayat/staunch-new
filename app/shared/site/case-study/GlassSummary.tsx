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
        'relative z-2 mt-auto mr-auto mb-7 ml-auto max-sm:order-3 max-sm:mt-4 w-[min(--spacing(268),calc(100%---spacing(7)))] 900:absolute 900:right-0 900:bottom-7 900:left-0 900:m-auto 900:mt-0 900:mb-0 rounded-4xl border border-white-a65 bg-linear-[135deg,var(--color-white-a50)_50%,var(--color-white-a20)_100%] px-7 pt-6 pb-5 text-center shadow-glass backdrop-blur-xl backdrop-saturate-[1.6]',
        className,
      )}
      delayMs={200}
      kind="rise"
    >
      <div className="mb-3 flex justify-center">
        <CaseImg
          className={cn('block h-control-md w-auto 900:h-control-xl', logoClassName)}
          image={logo}
          priority
        />
      </div>
      <p
        className={cn(
          'm-0 text-[clamp(--spacing(5),2vw,--spacing(7))] leading-[1.25] tracking-[-0.02em] text-neutral-1300',
          textClassName,
        )}
      >
        {children}
      </p>
    </Entrance>
  );
}
