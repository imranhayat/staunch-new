import type { ReactNode, SVGProps } from 'react';

import { cn } from '@/shared/lib/utils';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  /** Overrides the default 20px (`size-icon-md`) size. */
  size?: number | string;
};

/** Lucide glyph on a 24 grid, drawn at 20px with a 1.5 stroke, coloured by the surrounding text. */
export function createIcon(name: string, children: ReactNode) {
  function Icon({ className, size, ...props }: IconProps) {
    return (
      <svg
        aria-hidden={props['aria-label'] ? undefined : true}
        className={cn('shrink-0', size === undefined && 'size-icon-md', className)}
        data-icon={name}
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        {children}
      </svg>
    );
  }
  Icon.displayName = `${name}Icon`;
  return Icon;
}
