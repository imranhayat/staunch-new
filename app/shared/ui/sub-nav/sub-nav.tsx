import type { SubNavHeadingProps, SubNavProps } from './types';
import { getSubNavClassName, getSubNavHeadingClassName } from './utils';

/** A vertical list of links for one section of the product (account settings, for example). Give it an `aria-label`. */
export function SubNav({ className, ...props }: SubNavProps) {
  return <nav className={getSubNavClassName(className)} data-slot="sub-nav" {...props} />;
}

export function SubNavHeading({ className, ...props }: SubNavHeadingProps) {
  return (
    <span className={getSubNavHeadingClassName(className)} data-slot="sub-nav-heading" {...props} />
  );
}
