import type { FieldProps } from './types';
import { getFieldClassName } from './utils';

/** Wraps a label, a control and its hint or error: 4px between parts, 6px from label to control. */
export function Field({ className, ...props }: FieldProps) {
  return <div className={getFieldClassName(className)} data-slot="field" {...props} />;
}
