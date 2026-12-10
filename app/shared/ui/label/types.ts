import type { LabelHTMLAttributes, ReactNode } from 'react';

export type LabelDirection = 'vertical' | 'horizontal';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** `legend` labels a fieldset (a checkbox, radio or chip group). */
  as?: 'label' | 'span' | 'legend';
  /** Medium weight (the Design System label). Without it the label is regular. */
  bold?: boolean;
  children: ReactNode;
  description?: ReactNode;
  direction?: LabelDirection;
  /** Mutes the label, the required star and the description. */
  disabled?: boolean;
  /** Danger colour and `data-invalid`. */
  error?: boolean;
  hint?: boolean;
  hintIcon?: ReactNode;
  optional?: boolean;
  required?: boolean;
}
