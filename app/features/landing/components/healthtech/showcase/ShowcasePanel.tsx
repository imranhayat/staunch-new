import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { DARK_LOGO_FILTER } from '../../../constants';
import type { ShowcaseTab } from '../../../healthtech-content';

/** Client logos in the cards are drawn at 80% of their file size. */
const LOGO_SCALE = 0.8;

interface ShowcasePanelProps {
  active: boolean;
  labelledBy: string;
  panelId: string;
  /** Pinned on a phone: every panel stays in the layout so the card height does not jump. */
  pinned: boolean;
  tab: ShowcaseTab;
}

export function ShowcasePanel({ active, labelledBy, panelId, pinned, tab }: ShowcasePanelProps) {
  return (
    <div
      aria-hidden={!active}
      aria-labelledby={labelledBy}
      className={cn(
        'col-start-1 row-start-1 grid transition-opacity duration-400 ease-out motion-reduce:transition-none md:grid-cols-[minmax(0,353fr)_minmax(0,519fr)] md:gap-8',
        pinned ? 'gap-3' : 'gap-6',
        active ? 'opacity-100' : cn('pointer-events-none opacity-0', !pinned && 'max-md:hidden'),
      )}
      id={panelId}
      inert={!active}
      role="tabpanel"
    >
      <div className={cn('flex flex-col justify-between md:gap-6', pinned ? 'gap-2.5' : 'gap-6')}>
        <div>
          <img
            alt={tab.logo.alt}
            className={cn('max-w-none object-contain object-left', DARK_LOGO_FILTER)}
            decoding="async"
            height={Math.round(tab.logo.height * LOGO_SCALE)}
            loading="lazy"
            src={tab.logo.src}
            width={Math.round(tab.logo.width * LOGO_SCALE)}
          />
          <h3 className={cn('text-h4 font-normal md:mt-10', pinned ? 'mt-2.5' : 'mt-6')}>
            {tab.title}
          </h3>
          <p
            className={cn(
              'max-w-96 text-body-lg text-neutral-850 md:mt-4.5 md:text-heading-sm dark:text-neutral-300',
              pinned ? 'mt-1.5' : 'mt-4',
            )}
          >
            {tab.description}
          </p>
        </div>
        <Link
          className="w-fit border-b border-primary pb-1 text-body-lg font-medium text-primary dark:border-primary-light dark:text-primary-light transition-colors duration-200 hover:text-primary-pressed focus-visible:outline-none focus-visible:shadow-focus motion-reduce:transition-none"
          to={tab.href}
        >
          {tab.linkLabel}
        </Link>
      </div>
      <img
        alt={tab.visual.alt}
        className={cn(
          'aspect-[519/498] w-full rounded-2xl object-cover',
          pinned && 'max-md:mx-auto max-md:w-[min(100%,calc(var(--hv)*519/498))]',
        )}
        height={tab.visual.height}
        loading="lazy"
        src={tab.visual.src}
        width={tab.visual.width}
      />
    </div>
  );
}
