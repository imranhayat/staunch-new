import type { CSSProperties } from 'react';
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
  /** Places before (negative) or after (positive) the open panel; phones slide it sideways by this. */
  position: number;
  tab: ShowcaseTab;
}

export function ShowcasePanel({ active, labelledBy, panelId, position, tab }: ShowcasePanelProps) {
  return (
    <div
      aria-hidden={!active}
      aria-labelledby={labelledBy}
      className={cn(
        'col-start-1 row-start-1 grid gap-6 transition-opacity duration-400 ease-out motion-reduce:transition-none md:grid-cols-[minmax(0,353fr)_minmax(0,519fr)] md:gap-8',
        'max-md:translate-x-[calc((100%+--spacing(12))*var(--place))] max-md:transition-transform max-md:duration-500 max-md:ease-out max-md:motion-reduce:transition-none',
        active ? 'opacity-100' : 'pointer-events-none opacity-0 max-md:opacity-100',
      )}
      id={panelId}
      inert={!active}
      role="tabpanel"
      style={{ '--place': position } as CSSProperties}
    >
      <div className="flex flex-col justify-between gap-6">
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
          <h3 className="mt-6 text-h4 font-normal md:mt-10">{tab.title}</h3>
          <p className="mt-4 max-w-96 text-body-lg text-neutral-850 md:mt-4.5 md:text-heading-sm dark:text-neutral-300">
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
        className="aspect-[519/498] w-full rounded-2xl object-cover"
        height={tab.visual.height}
        loading="lazy"
        src={tab.visual.src}
        width={tab.visual.width}
      />
    </div>
  );
}
