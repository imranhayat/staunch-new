import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { useCardReveal } from '../../../hooks/useCardReveal';

interface ComplianceCardProps {
  /** Positioned art that fills the card. */
  art: ReactNode;
  className?: string;
  description: string;
  /** A photo card gets a deeper fade and brighter copy so the text stays readable over the people. */
  photo?: boolean;
  /** Dark text on a light card, or white text on a photo. */
  tone: 'dark' | 'light';
  surfaceClassName: string;
  title: string;
}

/** Glass frame around a tinted art box, with the title and copy laid over a fade at the bottom. */
export function ComplianceCard({
  art,
  className,
  description,
  photo = false,
  surfaceClassName,
  title,
  tone,
}: ComplianceCardProps) {
  const light = tone === 'light';
  const { handlers, open } = useCardReveal();

  return (
    <article
      className={cn(
        'group rounded-3xl bg-white-a20 p-2 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-light',
        className,
      )}
      data-open={open}
      {...handlers}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need focus to open the scrim
      tabIndex={0}
    >
      <div
        className={cn('relative isolate size-full overflow-hidden rounded-2xl', surfaceClassName)}
      >
        {art}
        <div
          aria-hidden
          className={cn(
            'absolute inset-0',
            light
              ? 'bg-linear-to-b from-transparent from-50% to-white-a80 to-75%'
              : photo
                ? 'bg-linear-to-b from-transparent from-40% to-black-a75 to-90%'
                : 'bg-linear-to-b from-transparent from-50% to-black-a60 to-85%',
          )}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-neutral-1850-a55 opacity-0 backdrop-blur-md transition-opacity duration-300 ease-out group-data-[open=true]:opacity-100 motion-reduce:transition-none"
        />
        <div
          className={cn(
            'absolute inset-x-6 bottom-6 z-20 flex flex-col gap-2 transition-colors duration-300 ease-out group-data-[open=true]:text-white motion-reduce:transition-none',
            light ? 'text-neutral-2200' : 'text-white',
          )}
        >
          <h3 className="font-display text-heading-lg font-semibold">{title}</h3>
          <p
            className={cn(
              'text-body-base font-medium transition-colors duration-300 ease-out group-data-[open=true]:text-white motion-reduce:transition-none',
              light ? 'text-neutral-850' : photo ? 'text-white-a85' : 'text-white-a60',
            )}
          >
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
