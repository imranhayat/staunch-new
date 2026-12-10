import { useId } from 'react';

import { groupLabelClass } from '@/shared/ui/dropdown/constants';
import { getDropdownItems } from '@/shared/ui/dropdown/utils';

import { useComboboxFilter } from './combobox-context';
import type { ComboboxGroupProps } from './types';

export function ComboboxGroup({ children, label }: ComboboxGroupProps) {
  const filter = useComboboxFilter();
  const query = filter?.query ?? '';
  const labelId = useId();
  const matches = getDropdownItems(children, query);

  if (matches.length === 0) {
    return null;
  }

  return (
    <div aria-labelledby={labelId} data-slot="combobox-group" role="group">
      <div className={groupLabelClass} data-slot="combobox-group-label" id={labelId}>
        {label}
      </div>
      {children}
    </div>
  );
}
