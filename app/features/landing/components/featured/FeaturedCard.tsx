import { cn } from '@/shared/lib/utils';
import { BlurSweep, HoverSlide } from '@/shared/motion/reveal';
import { SiteIcon, UI_ICONS } from '@/shared/site';

import type { FeaturedHover, FeaturedItem } from '../../featured-content';
import { PayoneerMark } from './PayoneerMark';
import { YahooFinanceMark } from './YahooFinanceMark';

function Logo({ className, logo }: { className?: string; logo: 'payoneer' | 'yahoo' }) {
  return logo === 'payoneer' ? (
    <PayoneerMark className={className} />
  ) : (
    <YahooFinanceMark className={className} />
  );
}

function HoverLayer({ hover }: { hover: FeaturedHover }) {
  const large = hover.size === 'lg';

  return (
    <>
      {/* The blur sits outside the fading layer so it starts at once, and a mask sweeps it in from the top. */}
      <BlurSweep
        as="span"
        className={cn(
          'absolute inset-0',
          large
            ? 'bg-site-hover-scrim-lg backdrop-blur-site-hover-lg'
            : 'bg-site-hover-scrim backdrop-blur-site-hover',
        )}
      />
      <div
        className={cn(
          'absolute inset-0 opacity-0 transition-opacity duration-300 ease-out motion-reduce:transition-none',
          'group-focus-within:opacity-100 group-hover:opacity-100 group-focus-visible:opacity-100',
        )}
      >
        <HoverSlide
          as="p"
          className={cn(
            'relative font-site-heading text-fg-inverse text-shadow-site-quote',
            large
              ? 'max-w-[547px] p-6 text-site-heading-md font-semibold md:p-10'
              : 'max-w-[414px] p-5 text-site-heading-sm font-medium md:p-6',
          )}
        >
          {hover.quote}
        </HoverSlide>
        <HoverSlide
          as="span"
          className={cn(
            'absolute flex items-center justify-center rounded-full border border-site-play-stroke bg-site-glass-20 text-fg-inverse',
            large
              ? 'right-4 bottom-4 size-14 backdrop-blur-site-md md:right-8 md:bottom-8 md:size-[84px]'
              : 'right-4 bottom-4 size-12 backdrop-blur-site-sm md:right-6 md:bottom-6 md:size-[60px]',
          )}
          from="bottom"
        >
          <SiteIcon
            className={large ? 'size-5 md:size-[26px]' : 'size-4 md:size-[19px]'}
            icon={UI_ICONS.moveUpRight}
          />
        </HoverSlide>
      </div>
    </>
  );
}

interface FeaturedCardProps {
  className?: string;
  item: FeaturedItem;
}

export function FeaturedCard({ className, item }: FeaturedCardProps) {
  return (
    <li
      aria-label={item.hover.quote}
      className={cn(
        'group relative isolate overflow-hidden rounded-site-card outline-none',
        'focus-visible:[box-shadow:var(--shadow-focus)]',
        className,
      )}
      // Focusable so the hover state is reachable from the keyboard.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
    >
      <img
        alt={item.alt}
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:scale-[1.06] group-hover:scale-[1.06] motion-reduce:transition-none"
        height={item.height}
        loading="lazy"
        src={item.src}
        width={item.width}
      />
      {item.rest === 'tint' ? (
        <span aria-hidden className="absolute inset-0 bg-site-photo-tint" />
      ) : null}
      {item.rest === 'scrim' ? (
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-transparent to-site-scrim-bliv transition-opacity duration-300 ease-out group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none"
        />
      ) : null}
      {/* The resting logo sits under the hover blur, so it softens away with the photo. */}
      {item.logo ? <Logo className={item.logoClassName} logo={item.logo} /> : null}
      <HoverLayer hover={item.hover} />
    </li>
  );
}
