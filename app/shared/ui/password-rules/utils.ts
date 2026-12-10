import { cn } from '@/shared/lib/utils';

import { listClass } from './constants';
import type { PasswordRule, PasswordRuleState } from './types';

export function getPasswordRuleState(rule: PasswordRule, password: string): PasswordRuleState {
  return rule.test(password) ? 'met' : 'unmet';
}

export const getPasswordRulesClassName = (className?: string) => cn(listClass, className);
