import type { ReactNode } from 'react';

/** Leading icon of a choice row: secondary text colour, purple once the row is selected. */
export function ChoiceIcon({ children }: { children: ReactNode }) {
  return (
    <span
      className="size-icon-md flex-none text-fg-secondary group-has-[input:checked]/choice:text-fg-primary [&>svg]:size-full"
      data-slot="choice-icon"
    >
      {children}
    </span>
  );
}
