import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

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

  return (
    <article className={cn('rounded-3xl bg-white-a20 p-2', className)}>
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
          className={cn(
            'absolute inset-x-6 bottom-6 flex flex-col gap-2',
            light ? 'text-neutral-2200' : 'text-white',
          )}
        >
          <h3 className="font-display text-heading-lg font-semibold">{title}</h3>
          <p
            className={cn(
              'text-body-base font-medium',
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
