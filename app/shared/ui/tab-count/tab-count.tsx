import type { TabCountProps } from './types';
import { getTabCountClassName } from './utils';

export function TabCount({ children, variant }: TabCountProps) {
  return (
    <span className={getTabCountClassName(variant)} data-slot="tab-count">
      {children}
    </span>
  );
}
