import type { ComponentProps, ReactNode } from 'react';

export type SubNavProps = ComponentProps<'nav'>;

export type SubNavHeadingProps = ComponentProps<'span'>;

export interface SubNavItemProps extends ComponentProps<'a'> {
  /** Render the child (a router `NavLink`, for example) as the link, as `SidebarMenuButton` does. */
  asChild?: boolean;
  /** Link text. With `asChild`, the single child element that becomes the link. */
  children: ReactNode;
  /** The page being shown: sets `aria-current="page"` and the selected look. */
  current?: boolean;
  /** Glyph before the label. */
  icon?: ReactNode;
}
