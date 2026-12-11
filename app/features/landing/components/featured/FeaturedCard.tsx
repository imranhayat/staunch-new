import { cn } from '@/shared/lib/utils';
import { SiteIcon, UI_ICONS } from '@/shared/site';

import type { FeaturedHover, FeaturedItem } from '../../featured-content';
import { PayoneerMark } from './PayoneerMark';
import { YahooFinanceMark } from './YahooFinanceMark';

const PLAY_TINT_CLASS = {
  brand: 'bg-site-play-brand',
  cool: 'bg-site-play-cool',
  warm: 'bg-site-play-warm',
} as const;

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
    <div
      className={cn(
        'absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out motion-reduce:transition-none',
        'group-focus-within:opacity-100 group-hover:opacity-100 group-focus-visible:opacity-100',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'absolute inset-0',
          large
            ? 'bg-site-hover-scrim-lg backdrop-blur-site-hover-lg'
            : 'bg-site-hover-scrim backdrop-blur-site-hover',
        )}
      />
      <p
        className={cn(
          'relative translate-y-2 font-site-heading text-fg-inverse opacity-0 text-shadow-site-quote',
          'transition-[opacity,translate] delay-100 duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
          'group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100',
          large
            ? 'max-w-[547px] p-6 text-site-heading-md font-semibold md:p-10'
            : 'max-w-[414px] p-5 text-site-heading-sm font-medium md:p-6',
        )}
      >
        {hover.quote}
      </p>
      <span
        aria-hidden
        className={cn(
          'absolute flex items-center justify-center rounded-full border border-site-play-stroke text-fg-inverse',
          PLAY_TINT_CLASS[hover.play],
          large
            ? 'right-4 bottom-4 size-14 backdrop-blur-site-md md:right-8 md:bottom-8 md:size-[84px]'
            : 'right-4 bottom-4 size-12 backdrop-blur-site-sm md:right-6 md:bottom-6 md:size-[60px]',
        )}
      >
        <SiteIcon
          className={large ? 'size-5 md:size-[26px]' : 'size-4 md:size-[19px]'}
          icon={UI_ICONS.moveUpRight}
        />
      </span>
    </div>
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
        className="absolute inset-0 -z-10 size-full object-cover"
        height={item.height}
        loading="lazy"
        src={item.src}
        width={item.width}
      />
      {item.rest === 'tint' ? (
        <span
          aria-hidden
          className="absolute inset-0 bg-site-photo-tint transition-opacity duration-500 ease-in-out group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none"
        />
      ) : null}
      {item.rest === 'scrim' ? (
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-transparent to-site-scrim-bliv transition-opacity duration-500 ease-in-out group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none"
        />
      ) : null}
      <HoverLayer hover={item.hover} />
      {item.logo ? (
        <Logo
          className={cn(
            item.logoClassName,
            'transition-opacity duration-500 ease-in-out group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none',
          )}
          logo={item.logo}
        />
      ) : null}
    </li>
  );
}
