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
    <header data-nav-tone="on-light" className={cn('px-4 pt-29 900:px-0', className)}>
      <div className="relative mx-auto flex min-h-190 w-[min(--spacing(330),100%)] flex-col justify-end overflow-hidden rounded-3xl bg-warning-300 p-6 pt-28 900:block 900:aspect-[1318/825] 900:min-h-180 900:w-[min(--spacing(330),calc(100%---spacing(31)))] 900:rounded-5xl 900:p-0">
        <CaseImg className="absolute inset-0 size-full object-cover" image={image} priority />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] bg-linear-to-t from-white/90 via-white/75 to-transparent 900:hidden"
        />
        <Entrance className="absolute top-7 left-6 z-[2] 900:top-16 900:left-16" delayMs={100}>
          {logo}
        </Entrance>
        <div className="relative z-[2] flex flex-col gap-10 900:absolute 900:bottom-30 900:left-16 900:w-125">
          <Entrance className="flex flex-wrap gap-2" delayMs={250}>
            {chips.map((chip) => (
              <span
                className={cn(
                  'rounded-lg px-3 py-1.5 font-label text-body-base leading-5 font-medium text-white uppercase',
                  chip.active ? 'bg-primary/80' : 'bg-black/20',
                )}
                key={chip.label}
              >
                {chip.label}
              </span>
            ))}
          </Entrance>
          <Entrance className="flex flex-col gap-6 text-neutral-2200" delayMs={400}>
            <div className="flex flex-col gap-2">
              <h1 className="m-0 font-display text-[clamp(--spacing(11),4.25vw,--spacing(14))] leading-[1.14] font-medium tracking-tighter">
                {title}
              </h1>
              <p className="m-0 font-display text-heading-lg leading-8 tracking-tight opacity-70">
                {subtitle}
              </p>
            </div>
            <p className="m-0 text-heading-md leading-7 tracking-tight">{blurb}</p>
          </Entrance>
        </div>
      </div>
    </header>
  );
}
