import { cn } from '@/shared/lib/utils';

import { columnsClass, layoutClass } from './constants';
import type { ChoiceListColumns, ChoiceListLayout } from './types';

export function getChoiceListClassName(
  className?: string,
  layout: ChoiceListLayout = 'stack',
  columns: ChoiceListColumns = 5,
) {
  return cn(layoutClass[layout], layout === 'grid' && columnsClass[columns], className);
}
