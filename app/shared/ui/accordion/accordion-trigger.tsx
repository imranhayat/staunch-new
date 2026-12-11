import { SiteIcon, UI_ICONS } from '@/shared/site';
import { ChevronDownIcon } from '@/shared/ui/icons';

import { useAccordionContext, useAccordionItemContext } from './accordion-context';
import { headerClass, iconClass } from './constants';
import { siteFaqChipClass, siteFaqLabelClass } from './site-faq';
import type { AccordionTriggerProps } from './types';
import { getTriggerClassName } from './utils';

export function AccordionTrigger({
  children,
  className,
  onClick,
  ...props
}: AccordionTriggerProps) {
  const item = useAccordionItemContext();
  const { variant } = useAccordionContext();
  const site = variant === 'site-faq';

  return (
    <h3 className={headerClass}>
      <button
        {...props}
        aria-controls={item.contentId}
        aria-expanded={item.open}
        className={getTriggerClassName(className, variant)}
        data-open={item.open || undefined}
        data-slot="accordion-trigger"
        data-value={item.value}
        disabled={item.disabled}
        id={item.triggerId}
        onClick={(event) => {
          onClick?.(event);

          if (!event.defaultPrevented) {
            item.toggle();
          }
        }}
        type="button"
      >
        <span className={site ? siteFaqLabelClass : 'min-w-px flex-1 text-start'}>{children}</span>
        {site ? (
          <span className={siteFaqChipClass} data-slot="accordion-trigger-icon">
            <SiteIcon icon={item.open ? UI_ICONS.minus : UI_ICONS.plus} />
          </span>
        ) : (
          <span className={iconClass} data-slot="accordion-trigger-icon">
            <ChevronDownIcon aria-hidden />
          </span>
        )}
      </button>
    </h3>
  );
}
