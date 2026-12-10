import type { ComponentProps } from 'react';

export interface PasswordRule {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

export type PasswordRuleState = 'met' | 'unmet';

export interface PasswordRulesProps extends Omit<ComponentProps<'ul'>, 'children'> {
  /** Announce changes to screen readers: adds `aria-live="polite"` and a spoken met or not met note per rule. Off by default. */
  announce?: boolean;
  /**
   * Show the list even when the field is empty and not focused. A non-empty password opens the list on its own.
   * Inside a `group/password` field the list also opens on focus.
   */
  open?: boolean;
  password: string;
  /** Defaults to the app's password policy (`PASSWORD_RULES`). */
  rules?: readonly PasswordRule[];
}
