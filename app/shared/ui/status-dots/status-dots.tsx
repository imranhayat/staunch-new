import type { StatusDotsProps } from './types';
import { getStatusDotClassName, getStatusDotsClassName } from './utils';

/** A strip of small dots showing recent history, oldest to newest. Always give it a text `label`. */
export function StatusDots({
  className,
  label,
  size = 'lg',
  states,
  wrap = true,
  ...props
}: StatusDotsProps) {
  return (
    <span
      {...props}
      aria-label={label}
      className={getStatusDotsClassName({ className, size, wrap })}
      data-size={size}
      data-slot="status-dots"
      role="img"
    >
      {states.map((state, index) => (
        <span
          key={index}
          aria-hidden
          className={getStatusDotClassName(state, size)}
          data-slot="status-dot"
          data-state={state}
        />
      ))}
    </span>
  );
}
