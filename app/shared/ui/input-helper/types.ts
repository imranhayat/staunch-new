import type { ReactNode } from 'react';

export interface InputHelperProps {
  children: ReactNode;
  /** `undefined` shows the default icon (info, or alert when invalid), `null` hides it, any node replaces it. */
  icon?: ReactNode | null;
  id: string;
  invalid?: boolean;
}
