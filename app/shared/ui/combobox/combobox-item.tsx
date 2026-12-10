import { type ReactNode } from 'react';

import { DropdownItem } from '@/shared/ui/dropdown';
import { itemMatchesQuery } from '@/shared/ui/dropdown/utils';

import { useComboboxFilter } from './combobox-context';
import type { ComboboxItemProps } from './types';

/** Wraps the part of a text label that the typed query matches in `<strong>`. */
function highlightMatch(label: ReactNode, query: string) {
  const needle = query.trim();

  if (!needle || typeof label !== 'string') {
    return label;
  }

  const index = label.toLowerCase().indexOf(needle.toLowerCase());

  if (index < 0) {
    return label;
  }

  return (
    <>
      {label.slice(0, index)}
      <strong>{label.slice(index, index + needle.length)}</strong>
      {label.slice(index + needle.length)}
    </>
  );
}

export function ComboboxItem({ children, ...props }: ComboboxItemProps) {
  const filter = useComboboxFilter();
  const query = filter?.query ?? '';

  if (!itemMatchesQuery(children, query)) {
    return null;
  }

  return <DropdownItem {...props}>{highlightMatch(children, query)}</DropdownItem>;
}
