import { cloneElement, isValidElement, type ReactElement } from 'react';
import { Link as RouterLink } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { baseClass, toneClass } from './constants';
import type { LinkProps } from './types';

export function Link({
  asChild = false,
  children,
  className,
  disabled,
  href = '',
  tone = 'primary',
  ...props
}: LinkProps) {
  const classes = cn(baseClass, toneClass[tone], className);

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>;

    return cloneElement(child, {
      'aria-disabled': disabled || undefined,
      className: cn(classes, child.props.className),
      'data-slot': 'link',
      'data-tone': tone === 'inherit' ? tone : undefined,
    } as typeof child.props);
  }

  return (
    <RouterLink
      {...props}
      aria-disabled={disabled || undefined}
      className={classes}
      data-slot="link"
      data-tone={tone === 'inherit' ? tone : undefined}
      to={href}
    >
      {children}
    </RouterLink>
  );
}
