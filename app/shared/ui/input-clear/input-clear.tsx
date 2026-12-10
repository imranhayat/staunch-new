import { XIcon } from '@/shared/ui/icons';

import { clearIconClass } from './constants';
import type { InputClearProps } from './types';
import { getInputClearClassName } from './utils';

/** Round clear button, the last child of a search field once it holds text. */
export function InputClear({
  'aria-label': ariaLabel = 'Clear search',
  className,
  type = 'button',
  ...props
}: InputClearProps) {
  return (
    <button
      aria-label={ariaLabel}
      className={getInputClearClassName(className)}
      data-slot="input-clear"
      type={type}
      {...props}
    >
      <XIcon className={clearIconClass} />
    </button>
  );
}
