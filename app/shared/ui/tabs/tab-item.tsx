import { TabCount } from '@/shared/ui/tab-count';

import { itemIconClass } from './constants';
import { useTabsContext } from './tabs-context';
import type { TabItemProps } from './types';
import { getItemClassName, getPanelId, getTabId, isTabSelected } from './utils';

function ItemBadge({
  badge,
  variant,
}: {
  badge: TabItemProps['badge'];
  variant: 'pill' | 'underline';
}) {
  if (badge == null) {
    return null;
  }

  if (typeof badge === 'string' || typeof badge === 'number') {
    return <TabCount variant={variant}>{badge}</TabCount>;
  }

  return badge;
}

export function TabItem({
  badge,
  children,
  className,
  disabled,
  interaction,
  leftIcon,
  value,
}: TabItemProps) {
  const context = useTabsContext();
  const live = context !== null && interaction === undefined;
  const selected =
    live && context ? Boolean(value && context.value === value) : isTabSelected(interaction);
  const variant = context?.variant ?? 'underline';
  const classNames = getItemClassName({
    className,
    fullWidth: context?.fullWidth ?? false,
    interaction,
    size: context?.size ?? 'default',
    variant,
  });

  const content = (
    <>
      {leftIcon ? (
        <span className={itemIconClass} data-slot="tab-item-icon">
          {leftIcon}
        </span>
      ) : null}
      {children}
      <ItemBadge badge={badge} variant={variant} />
    </>
  );

  if (live && context) {
    return (
      <button
        aria-controls={context.id && value ? getPanelId(context.id, value) : undefined}
        aria-selected={selected}
        className={classNames}
        data-selected={selected || undefined}
        data-slot="tab-item"
        data-value={value}
        disabled={disabled}
        id={context.id && value ? getTabId(context.id, value) : undefined}
        onClick={() => {
          if (value) {
            context.onValueChange(value);
          }
        }}
        role="tab"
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
      data-slot="tab-item"
    >
      {content}
    </div>
  );
}
