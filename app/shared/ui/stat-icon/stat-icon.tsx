import type { StatIconProps } from './types';
import { getStatIconClassName } from './utils';

/** Round 48px chip tinted by status. Status is still carried by the icon and the words next to it. */
export function StatIcon({ children, className, tone = 'neutral', ...props }: StatIconProps) {
  return (
    <span
      {...props}
      className={getStatIconClassName(tone, className)}
      data-slot="stat-icon"
      data-tone={tone === 'neutral' ? undefined : tone}
    >
      {children}
    </span>
  );
}
