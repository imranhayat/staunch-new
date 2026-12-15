import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Entrance } from '@/shared/motion/reveal/entrance';

import { CaseImg } from './CaseImg';
import type { CaseChip, CaseImage } from './types';

export type CaseHeroCardProps = {
  image: CaseImage;
  /** Client logo shown top left. */
  logo: ReactNode;
  chips: readonly CaseChip[];
  title: string;
  subtitle: string;
  blurb: string;
  className?: string;
};

/**
 * Rounded card hero: a picture with the client logo top left and, bottom left, tag chips, name, one-liner and blurb.
 * Each piece rises in on its own delay (100, 250, 400, 550ms).
 */
export function CaseHeroCard({
  blurb,
  chips,
  className,
  image,
  logo,
  subtitle,
  title,
}: CaseHeroCardProps) {
  return (
    <header data-nav-tone="on-light" className={cn('px-4 pt-[116px] min-[900px]:px-0', className)}>
      <div className="relative mx-auto flex min-h-[760px] w-[min(1318px,100%)] flex-col justify-end overflow-hidden rounded-[28px] bg-site-cs-hb-orange p-6 pt-[110px] min-[900px]:block min-[900px]:aspect-[1318/825] min-[900px]:min-h-[720px] min-[900px]:w-[min(1318px,calc(100%-122px))] min-[900px]:rounded-[40px] min-[900px]:p-0">
        <CaseImg className="absolute inset-0 size-full object-cover" image={image} priority />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] bg-linear-to-t from-site-bg-light/90 via-site-bg-light/75 to-transparent min-[900px]:hidden"
        />
        <Entrance
          className="absolute top-7 left-6 z-[2] min-[900px]:top-16 min-[900px]:left-16"
          delayMs={100}
        >
          {logo}
        </Entrance>
        <div className="relative z-[2] flex flex-col gap-10 min-[900px]:absolute min-[900px]:bottom-[120px] min-[900px]:left-16 min-[900px]:w-[500px]">
          <Entrance className="flex flex-wrap gap-2" delayMs={250}>
            {chips.map((chip) => (
              <span
                className={cn(
                  'rounded-lg px-3 py-1.5 font-site-mono text-[14px] leading-5 font-medium text-site-bg-light uppercase',
                  chip.active ? 'bg-site-brand/80' : 'bg-site-bg-dark/20',
                )}
                key={chip.label}
              >
                {chip.label}
              </span>
            ))}
          </Entrance>
          <Entrance className="flex flex-col gap-6 text-site-text-dark" delayMs={400}>
            <div className="flex flex-col gap-2">
              <h1 className="m-0 font-site-heading text-[clamp(44px,4.25vw,56px)] leading-[1.14] font-medium tracking-[-1px]">
                {title}
              </h1>
              <p className="m-0 font-site-heading text-[24px] leading-8 tracking-[-0.25px] opacity-70">
                {subtitle}
              </p>
            </div>
            <p className="m-0 text-[20px] leading-7 tracking-[-0.25px]">{blurb}</p>
          </Entrance>
        </div>
      </div>
    </header>
  );
}
