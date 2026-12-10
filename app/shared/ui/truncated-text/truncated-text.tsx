import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';

import { Tooltip } from '@/shared/ui/tooltip/tooltip';

import { tooltipTextClass } from './constants';
import type { TruncatedTextProps } from './types';
import { getTextClassName, isOverflowing } from './utils';

/** Single line of text that ends in "…" when it does not fit, with the full text in a tooltip. */
export function TruncatedText({ children, className }: TruncatedTextProps): ReactNode {
  const ref = useRef<HTMLSpanElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => setIsTruncated(isOverflowing(element));
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [children]);

  return (
    <Tooltip content={<span className={tooltipTextClass}>{children}</span>} disabled={!isTruncated}>
      <span
        className={getTextClassName(className)}
        data-slot="truncated-text"
        data-state={isTruncated ? 'truncated' : 'fits'}
        ref={ref}
      >
        {children}
      </span>
    </Tooltip>
  );
}
