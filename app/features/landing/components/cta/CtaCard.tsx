import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Drift, Sheen } from '@/shared/motion/loop';

import { CTA_COPY } from '../../closing-content';
import { CandleBars } from './CandleBars';

interface CtaCardProps {
  /** Draws thin candle bars on a plain violet card instead of the wave picture. */
  bars?: boolean;
  /** The call to action under the heading: a button, or nothing where the page draws its own. */
  children?: ReactNode;
  /** Merged over the card's own classes. */
  className?: string;
  description?: string;
  /** The wave picture's height classes; the default is a fixed band, a taller card passes a height that follows it. */
  driftClassName?: string;
  /** Merged over the classes of the box that holds the heading and description. */
  headingClassName?: string;
  title: string;
  /** The heading's id, for the section's `aria-labelledby`. */
  titleId: string;
}

/** The violet banner card: client avatars, a heading and an action over a drifting wave picture. */
export function CtaCard({
  bars = false,
  children,
  className,
  description,
  driftClassName = 'h-102',
  headingClassName,
  title,
  titleId,
}: CtaCardProps) {
  return (
    <div
      className={cn(
        'relative isolate mx-auto flex min-h-92 w-full max-w-content flex-col items-start justify-center overflow-hidden rounded-4xl p-8 text-white md:p-16',
        bars ? 'bg-primary' : 'bg-neutral-2250',
        className,
      )}
    >
      {bars ? (
        <CandleBars />
      ) : (
        <>
          <Drift className={cn('absolute inset-x-0 -top-6 -z-10 w-full', driftClassName)}>
            <img
              alt=""
              aria-hidden
              className="size-full object-cover"
              decoding="async"
              height={748}
              loading="lazy"
              src="/images/landing/cta-bg.webp"
              width={2103}
            />
          </Drift>
          <Sheen className="absolute inset-0 -z-10" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-primary/75 lg:hidden" />
        </>
      )}
      <ul aria-label="Clients" className="flex h-16 items-center">
        {CTA_COPY.avatars.map((avatar, index) => (
          <li
            className="relative -ml-4 first:ml-0"
            key={avatar.src}
            style={{ zIndex: index === 1 ? 1 : 0 }}
          >
            <img
              alt={avatar.alt}
              className={
                index === 1
                  ? 'size-16 rounded-full object-cover'
                  : 'size-14 rounded-full object-cover'
              }
              decoding="async"
              height={index === 1 ? 64 : 54}
              loading="lazy"
              src={avatar.src}
              width={index === 1 ? 64 : 54}
            />
          </li>
        ))}
      </ul>
      <div
        className={cn(
          'mt-8 flex min-h-16 flex-col justify-center font-sans lg:h-16',
          headingClassName,
        )}
      >
        <h2 className="text-h2 font-semibold" id={titleId}>
          {title}
        </h2>
        {description ? <p className="mt-1 text-heading-sm leading-6">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}
