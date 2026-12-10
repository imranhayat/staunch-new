import { ChevronDownIcon, ChevronsUpDownIcon, ChevronUpIcon } from '@/shared/ui/icons';

import { sortIconClass } from './tanStackTableTableClasses';
import type { SortIconProps } from './tanStackTableTypes';

export function DEFAULT_SORT_ICON({ sortOrder }: SortIconProps) {
  if (sortOrder === 'ascend') return <ChevronUpIcon className={sortIconClass(true)} />;
  if (sortOrder === 'descend') return <ChevronDownIcon className={sortIconClass(true)} />;
  return <ChevronsUpDownIcon className={sortIconClass(false)} />;
}
