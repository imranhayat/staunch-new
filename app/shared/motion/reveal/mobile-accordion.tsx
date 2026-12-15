import { type ReactNode, useId, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { HeightCollapse } from '@/shared/motion/reveal/height-collapse';

export type MobileAccordionItem = {
  id: string;
  title: string;
  /** Counter beside the title, e.g. `01 / 05`. */
  tag?: string;
  /** Picture and copy shown while the item is open. */
  content: ReactNode;
};

export type MobileAccordionProps = {
  items: readonly MobileAccordionItem[];
  /** Name of each trigger button, e.g. `Show challenge: Slow decisions`. */
  buttonLabel?: (item: MobileAccordionItem) => string;
  className?: string;
};

/** Picture frame for an item's content. Children fill it (`size-full object-cover`). */
export function MobileAccordionMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-site-cs-panel [&_img]:object-cover',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Phone accordion (catalog name: mobile-accordion): a stacked list of titles with dividers. Tapping one opens its picture
 * and copy below it and closes the previous one; the first starts open. Scrolling never changes it.
 */
export function MobileAccordion({ buttonLabel, className, items }: MobileAccordionProps) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className={cn('flex flex-col', className)}>
      {items.map((item, index) => {
        const active = index === open;
        const buttonId = `${base}-trigger-${index}`;
        const regionId = `${base}-region-${index}`;

        return (
          <div className="border-t border-site-ai-industry-divider last:border-b" key={item.id}>
            <button
              aria-controls={regionId}
              aria-expanded={active}
              aria-label={buttonLabel?.(item)}
              className={cn(
                'flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left font-site-heading text-site-ai-tab font-medium text-site-bg-light outline-none focus-visible:shadow-[inset_0_0_0_3px_var(--ring-focus)]',
                !active && 'opacity-60',
              )}
              id={buttonId}
              onClick={() => setOpen(index)}
              type="button"
            >
              {item.title}
              {item.tag ? (
                <span className="shrink-0 pt-1.5 font-site-heading text-[13px] leading-none font-normal whitespace-nowrap text-site-bg-light/70">
                  {item.tag}
                </span>
              ) : null}
            </button>
            <HeightCollapse aria-labelledby={buttonId} id={regionId} open={active} role="region">
              <div className="pb-6">{item.content}</div>
            </HeightCollapse>
          </div>
        );
      })}
    </div>
  );
}
