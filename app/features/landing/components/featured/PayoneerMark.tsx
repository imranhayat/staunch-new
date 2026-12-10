import { cn } from '@/shared/lib/utils';

import { PAYONEER_RING } from '../../featured-content';

/** Payoneer ring and wordmark. Sizes scale with the box width via container query units. */
export function PayoneerMark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('@container absolute flex aspect-[256/49] items-center', className)}
    >
      <img
        alt={PAYONEER_RING.alt}
        className="h-full w-[19.4%] object-contain"
        height={PAYONEER_RING.height}
        loading="lazy"
        src={PAYONEER_RING.src}
        width={PAYONEER_RING.width}
      />
      <span className="ml-[3.9%] font-site-cta text-[18cqw] leading-none font-semibold tracking-tight text-fg-inverse">
        Payoneer
      </span>
    </div>
  );
}
