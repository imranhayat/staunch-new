import { useMemo } from 'react';

import { AccordionContext } from './accordion-context';
import type { AccordionProps } from './types';
import { useAccordion } from './use-accordion';
import { getRootClassName, handleAccordionKeyDown } from './utils';

export function Accordion({
  children,
  className,
  collapsible = false,
  defaultValue,
  disabled = false,
  onKeyDown,
  onValueChange,
  type = 'single',
  value,
  variant = 'default',
  ...props
}: AccordionProps) {
  const context = useAccordion({
    collapsible,
    defaultValue,
    disabled,
    onValueChange: onValueChange as ((next: string | string[]) => void) | undefined,
    type,
    value,
  });

  const contextValue = useMemo(() => ({ ...context, variant }), [context, variant]);

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        role="presentation"
        {...props}
        className={getRootClassName(className, variant)}
        data-disabled={disabled || undefined}
        data-slot="accordion"
        data-type={type}
        data-variant={variant}
        onKeyDown={(event) => {
          onKeyDown?.(event);

          if (!event.defaultPrevented) {
            handleAccordionKeyDown(event);
          }
        }}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}
