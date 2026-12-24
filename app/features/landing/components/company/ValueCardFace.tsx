import { BRAND_LOGOS, SiteIcon } from '@/shared/site';

import type { CompanyValue } from '../../company-content';
import { ValueArt } from './ValueArt';

export function ValueCardFront({ index, value }: { index: number; value: CompanyValue }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-3xl 900:justify-between 900:gap-0 border border-neutral-150 bg-white p-3 transition-[border-color,box-shadow] duration-300 group-hover:border-primary group-hover:shadow-md dark:border-white-a10 dark:bg-neutral-1850">
      <div className="relative h-52 overflow-hidden 900:h-65.5 rounded-xl bg-primary-soft dark:bg-primary-a16">
        <ValueArt icon={value.icon} />
        <span className="absolute top-3.5 left-4 font-label text-body-sm font-medium text-primary-pressed dark:text-primary-300">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="px-4 pb-2.5">
        <h3 className="mb-2 font-display text-heading-md font-semibold tracking-tight text-neutral-2200 dark:text-white">
          {value.title}
        </h3>
        <p className="min-h-18 text-body-base leading-6 text-neutral-1000 dark:text-neutral-400">
          {value.text}
        </p>
      </div>
    </div>
  );
}

export function ValueCardBack() {
  return (
    <div className="grid h-full place-items-center rounded-3xl border border-white-a25 bg-primary">
      <SiteIcon className="h-14 w-18.5 text-white" icon={BRAND_LOGOS.staunchMark} />
    </div>
  );
}
