import type { CaseStudyStore } from '../../industry-types';

const BADGES = {
  'app-store': {
    alt: (title: string) => `Download ${title} on the App Store`,
    height: 114,
    src: '/images/mobile-app/badge-app-store.png',
    width: 393,
  },
  'google-play': {
    alt: (title: string) => `Get ${title} on Google Play`,
    height: 113,
    src: '/images/mobile-app/badge-google-play.png',
    width: 393,
  },
} as const;

/** Google Play and App Store badges: bottom right of the card from tablet up, under the text on a phone. */
export function StoreBadges({
  stores,
  title,
}: {
  stores: readonly CaseStudyStore[];
  title: string;
}) {
  return (
    <ul
      aria-label={`${title} on the app stores`}
      className="pointer-events-auto mt-5 flex items-center gap-3 max-380:gap-2 md:absolute md:right-8 md:bottom-8 md:z-2 md:mt-0"
    >
      {stores.map((store) => {
        const badge = BADGES[store.kind];
        return (
          <li key={store.kind}>
            <a
              className="block rounded-md focus-visible:shadow-focus focus-visible:outline-none"
              href={store.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                alt={badge.alt(title)}
                className="block h-control-md w-auto max-380:h-control-sm"
                height={badge.height}
                loading="lazy"
                src={badge.src}
                width={badge.width}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
