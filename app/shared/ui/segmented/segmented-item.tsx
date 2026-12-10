import { Badge } from '@/shared/ui/badge';

import { itemIconClass } from './constants';
import { useSegmentedContext } from './segmented-context';
import type { SegmentedItemProps } from './types';
import { getItemClassName } from './utils';

function ItemBadge({ badge }: { badge: SegmentedItemProps['badge'] }) {
  if (badge == null) {
    return null;
  }

  if (typeof badge === 'string' || typeof badge === 'number') {
    return <Badge variant="neutral">{badge}</Badge>;
  }

  return badge;
}

export function SegmentedItem({
  'aria-label': ariaLabel,
  badge,
  children,
  className,
  disabled,
  interaction,
  leftIcon,
  value,
}: SegmentedItemProps) {
  const context = useSegmentedContext();
  const live = context !== null && interaction === undefined;
  const selected =
    live && context ? Boolean(value && context.value === value) : interaction === 'active';
  const classNames = getItemClassName({
    block: context?.block ?? false,
    className,
    iconOnly: context?.iconOnly ?? false,
    interaction,
    size: context?.size ?? 'default',
  });

  const content = (
    <>
      {leftIcon ? (
        <span className={itemIconClass} data-slot="segmented-item-icon">
          {leftIcon}
        </span>
      ) : null}
      {children}
      <ItemBadge badge={badge} />
    </>
  );

  if (live && context) {
    return (
      <button
        aria-checked={selected}
        aria-label={ariaLabel}
        className={classNames}
        data-selected={selected || undefined}
        data-slot="segmented-item"
        data-value={value}
        disabled={disabled}
        onClick={() => {
          if (value) {
            context.onValueChange(value);
          }
        }}
        role="radio"
        tabIndex={context.roving ? (selected ? 0 : -1) : undefined}
        type="button"
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={classNames}
      data-interaction={interaction}
      data-selected={selected || undefined}
      data-slot="segmented-item"
    >
      {content}
    </div>
  );
}
