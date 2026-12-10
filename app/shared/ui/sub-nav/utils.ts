import { cn } from '@/shared/lib/utils';

import { headingClass, itemClass, navClass } from './constants';

export const getSubNavClassName = (className?: string) => cn(navClass, className);

export const getSubNavHeadingClassName = (className?: string) => cn(headingClass, className);

export const getSubNavItemClassName = (className?: string) =>
  cn('group/sub-nav-item', itemClass, className);
