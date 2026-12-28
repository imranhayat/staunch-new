import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

type SubpageSectionProps = Omit<ComponentProps<'section'>, 'ref'> & {
  /** A plain wrapper when the content is not a landmark of its own. */
  as?: 'div' | 'section';
};

/** White (dark-theme: near-black) body band of an inner page, under its `SubpageHeader`. */
export function SubpageSection({ as: Tag = 'section', className, ...props }: SubpageSectionProps) {
  return (
    <Tag
      className={cn(
        'bg-white px-(--page-gutter) py-16 text-neutral-2200 dark:bg-neutral-2200 dark:text-white lg:py-25',
        className,
      )}
      {...props}
    />
  );
}
