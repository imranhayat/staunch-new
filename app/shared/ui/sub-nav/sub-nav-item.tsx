import { Slot } from 'radix-ui';

import { iconClass } from './constants';
import type { SubNavItemProps } from './types';
import { getSubNavItemClassName } from './utils';

export function SubNavItem({
  asChild = false,
  children,
  className,
  current = false,
  icon,
  ...props
}: SubNavItemProps) {
  const Comp = asChild ? Slot.Root : 'a';

  return (
    <Comp
      aria-current={current ? 'page' : undefined}
      className={getSubNavItemClassName(className)}
      data-slot="sub-nav-item"
      {...props}
    >
      {icon ? (
        <span aria-hidden className={iconClass} data-slot="sub-nav-icon">
          {icon}
        </span>
      ) : null}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  );
}
