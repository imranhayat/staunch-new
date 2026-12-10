import { PASSWORD_RULES } from '@/shared/lib/schemas';
import { CheckIcon, MinusIcon } from '@/shared/ui/icons';

import { itemClass, rowStateClass, stateLabel } from './constants';
import type { PasswordRulesProps } from './types';
import { getPasswordRulesClassName, getPasswordRuleState } from './utils';

/** Checklist under a new-password field. Hidden until the field is focused or has a value. */
export function PasswordRules({
  announce = false,
  className,
  open = false,
  password,
  rules = PASSWORD_RULES,
  ...props
}: PasswordRulesProps) {
  const revealed = open || password.length > 0;

  return (
    <ul
      aria-live={announce ? 'polite' : undefined}
      className={getPasswordRulesClassName(className)}
      data-open={revealed || undefined}
      data-slot="password-rules"
      {...props}
    >
      {rules.map((rule) => {
        const state = getPasswordRuleState(rule, password);

        return (
          <li className={`${itemClass} ${rowStateClass[state]}`} data-state={state} key={rule.id}>
            {state === 'met' ? (
              <CheckIcon aria-hidden size={14} />
            ) : (
              <MinusIcon aria-hidden size={14} />
            )}
            <span>{rule.label}</span>
            {announce ? <span className="sr-only">{stateLabel[state]}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
