import type { DividerProps } from './types';
import { getLabelClassName, getLineClassName, getRootClassName } from './utils';

/** With children it is the labelled form ("or continue with"): a line either side of the text. */
export function Divider({
  children,
  className,
  decorative = true,
  orientation = 'horizontal',
  tone = 'subtle',
  ...props
}: DividerProps) {
  if (children) {
    return (
      <div
        {...props}
        className={getLabelClassName(className)}
        data-orientation="horizontal"
        data-slot="divider"
        role="separator"
      >
        {children}
      </div>
    );
  }

  return (
    <div
      aria-hidden={decorative ? true : undefined}
      aria-orientation={decorative ? undefined : orientation}
      className={getRootClassName(orientation, className)}
      data-orientation={orientation}
      data-slot="divider"
      data-tone={tone}
      role={decorative ? undefined : 'separator'}
      {...props}
    >
      <span className={getLineClassName(orientation, tone)} />
    </div>
  );
}
