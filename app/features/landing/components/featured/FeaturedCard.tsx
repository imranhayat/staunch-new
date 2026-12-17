import { Link } from 'react-router';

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

function HoverLayer({ hover, href, name }: { hover: FeaturedHover; href: string; name: string }) {
  const large = hover.size === 'lg';

  return (
    <>
      {/* The blur sits outside the fading layer so it starts at once, and a mask sweeps it in from the top. */}
      <BlurSweep
        as="span"
        className={cn(
          'absolute inset-0',
          large ? 'bg-black-a30 backdrop-blur-lg' : 'bg-black-a30 backdrop-blur-md',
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
            'relative font-display text-fg-inverse text-shadow-soft',
            large
              ? 'max-w-137 p-5 text-heading-sm font-semibold md:p-10 md:text-heading-lg'
              : 'max-w-104 p-4 text-body-lg font-medium md:p-6 md:text-heading-md',
          )}
        >
          {hover.quote}
        </HoverSlide>
        <HoverSlide
          as="span"
          className={cn(
            'absolute flex items-center justify-center rounded-full border border-white-a60 bg-white-a20 text-fg-inverse',
            large
              ? 'right-4 bottom-4 size-14 backdrop-blur-lg md:right-8 md:bottom-8 md:size-21'
              : 'right-4 bottom-4 size-12 backdrop-blur-md md:right-6 md:bottom-6 md:size-15',
          )}
          from="bottom"
        >
          <Link
            aria-label={`Read the ${name} feature (opens in a new tab)`}
            className="flex size-full items-center justify-center rounded-full outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
            to={href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <SiteIcon
              className={large ? 'size-5 md:size-icon-lg' : 'size-4 md:size-icon-md'}
              icon={UI_ICONS.moveUpRight}
            />
          </Link>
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
        'group relative isolate overflow-hidden rounded-2xl outline-none',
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
      {item.rest === 'tint' ? <span aria-hidden className="absolute inset-0 bg-black-a20" /> : null}
      {item.rest === 'scrim' ? (
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-transparent to-neutral-2000-a60 transition-opacity duration-300 ease-out group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none"
        />
      ) : null}
      {/* The resting logo sits under the hover blur, so it softens away with the photo. */}
      {item.logo ? <Logo className={item.logoClassName} logo={item.logo} /> : null}
      <HoverLayer
        hover={item.hover}
        href={item.href}
        name={item.id === 'yahoo' ? 'Yahoo Finance' : item.alt}
      />
    </li>
  );
}
