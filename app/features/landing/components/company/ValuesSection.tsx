import { CardDeal, type CardDealItem } from '@/shared/motion/scroll';

import { COMPANY_VALUES, VALUES_COPY } from '../../company-content';
import { ValueCardBack, ValueCardFront } from './ValueCardFace';

const DEAL_ITEMS: readonly CardDealItem[] = COMPANY_VALUES.map((value, index) => ({
  back: <ValueCardBack />,
  front: <ValueCardFront index={index} value={value} />,
  id: value.title,
}));

function ValuesHeader() {
  return (
    <div className="grid gap-10 900:grid-cols-[--spacing(105)_1fr] 900:gap-12">
      <h2
        className="font-display 900:self-center text-display font-medium text-neutral-2200 dark:text-white sm:text-display-sm md:text-display-xl md:leading-16.5"
        id="values-title"
      >
        {VALUES_COPY.lead} <span className="text-primary">culture</span>
        <br />
        and <span className="text-primary">values</span>
      </h2>
      <dl>
        {VALUES_COPY.rows.map((row) => (
          <div
            className="grid gap-2 border-t border-neutral-150 py-6 dark:border-white-a10 700:grid-cols-[--spacing(30)_1fr] 700:gap-6 700:py-9"
            key={row.label}
          >
            <dt className="font-label text-body-sm font-medium tracking-wider text-primary-pressed uppercase dark:text-primary-300 700:pt-3">
              {row.label}
            </dt>
            <dd className="font-display text-heading-md font-medium text-neutral-2200 dark:text-white md:text-display md:leading-11">
              {row.text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ValuesSection() {
  return (
    <section
      aria-labelledby="values-title"
      className="bg-white pt-16 dark:bg-neutral-2200 900:pt-0"
      data-nav-tone="on-light"
      id="values"
    >
      <CardDeal cardClassName="rounded-3xl" header={<ValuesHeader />} items={DEAL_ITEMS} />
    </section>
  );
}
