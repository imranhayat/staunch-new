import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { DARK_LOGO_FILTER } from '../../../constants';
import type { ShowcaseTab } from '../../../healthtech-content';

interface ShowcasePanelProps {
  active: boolean;
  labelledBy: string;
  panelId: string;
  tab: ShowcaseTab;
}

export function ShowcasePanel({ active, labelledBy, panelId, tab }: ShowcasePanelProps) {
  return (
    <div
      aria-hidden={!active}
      aria-labelledby={labelledBy}
      className={cn(
        'col-start-1 row-start-1 grid gap-6 transition-opacity duration-400 ease-out motion-reduce:transition-none md:grid-cols-[minmax(0,353fr)_minmax(0,519fr)] md:gap-8',
        active ? 'opacity-100' : 'pointer-events-none opacity-0 max-md:hidden',
      )}
      id={panelId}
      inert={!active}
      role="tabpanel"
    >
      <div className="flex flex-col justify-between gap-6">
        <div>
          <img
            alt={tab.logo.alt}
            className={cn('max-w-none object-contain object-left', DARK_LOGO_FILTER)}
            decoding="async"
            height={tab.logo.height}
            loading="lazy"
            src={tab.logo.src}
            width={tab.logo.width}
          />
          <h3 className="mt-6 font-sans text-heading-xl font-normal md:mt-10 md:text-4xl md:leading-9.5">
            {tab.title}
          </h3>
          <p className="mt-4 max-w-96 md:mt-4.5 text-body-lg text-neutral-850 dark:text-neutral-300 md:text-heading-sm">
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
