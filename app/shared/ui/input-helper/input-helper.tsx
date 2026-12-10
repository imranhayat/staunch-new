import { CircleAlertIcon, InfoIcon } from '@/shared/ui/icons';

import { helperIconClass } from './constants';
import type { InputHelperProps } from './types';
import { getInputHelperClassName } from './utils';

/**
 * Message under a control. `icon` works as before: `undefined` shows the default icon (the info icon,
 * or the alert icon for an error), `null` hides it, any node replaces it.
 */
export function InputHelper({ children, icon, id, invalid = false }: InputHelperProps) {
  const defaultIcon = invalid ? <CircleAlertIcon /> : <InfoIcon />;
  const resolvedIcon = icon === undefined ? defaultIcon : icon;

  return (
    <p className={getInputHelperClassName(invalid)} data-slot="input-helper" id={id}>
      {resolvedIcon ? <span className={helperIconClass}>{resolvedIcon}</span> : null}
      <span>{children}</span>
    </p>
  );
}
