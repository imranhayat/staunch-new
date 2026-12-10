import { type ReactNode, useId } from 'react';

import { groupLabelClass, separatorClass } from './constants';
import { useDropdownContext } from './dropdown-context';

/** A labelled set of options (`menu-label` over the options). */
export function DropdownGroup({ children, label }: { children: ReactNode; label: ReactNode }) {
  const labelId = useId();
  const Comp = useDropdownContext()?.itemAs ?? 'div';
  const List = Comp === 'li' ? 'ul' : 'div';

  return (
    <Comp aria-labelledby={labelId} data-slot="dropdown-group" role="group">
      <div className={groupLabelClass} data-slot="dropdown-group-label" id={labelId}>
        {label}
      </div>
      <List className="contents" role="presentation">
        {children}
      </List>
    </Comp>
  );
}

export function DropdownSeparator() {
  const Comp = useDropdownContext()?.itemAs ?? 'div';

  return <Comp aria-orientation="horizontal" className={separatorClass} role="separator" />;
}
