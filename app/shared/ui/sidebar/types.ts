export const SIDEBAR_ICON_NAMES = [
  'dashboard',
  'email',
  'sms',
  'users',
  'imports',
  'settings',
  'notifications',
  'logout',
  'contact',
] as const;

export type SidebarIconName = (typeof SIDEBAR_ICON_NAMES)[number];

export interface SidebarIconProps {
  active?: boolean;
  className?: string;
  name: SidebarIconName;
}
