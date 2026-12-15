import type { ComponentType } from 'react';

import { cn } from '@/shared/lib/utils';
import {
  BellIcon,
  CircleHelpIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareTextIcon,
  SettingsIcon,
  UploadIcon,
  UsersIcon,
} from '@/shared/ui/icons';

import type { SidebarIconName, SidebarIconProps } from './types';

const ICONS: Record<SidebarIconName, ComponentType<{ className?: string }>> = {
  contact: CircleHelpIcon,
  dashboard: LayoutDashboardIcon,
  email: MailIcon,
  sms: MessageSquareTextIcon,
  logout: LogOutIcon,
  notifications: BellIcon,
  users: UsersIcon,
  imports: UploadIcon,
  settings: SettingsIcon,
};

export function SidebarIcon({ active = false, className, name }: SidebarIconProps) {
  const IconComponent = ICONS[name];

  return (
    <span
      className={cn(
        'size-icon-lg shrink-0 text-fg-accent [&_svg]:size-full [&_svg]:fill-fill-icon-brand [&_svg]:transition-[transform,fill,color] [&_svg]:duration-(--duration-base) [&_svg]:ease-(--ease-standard)',
        active &&
          '[&_svg]:scale-[1.08] [&_svg]:fill-[color-mix(in_oklab,var(--bg-primary)_34%,transparent)]',
        className,
      )}
      data-active={active || undefined}
      data-slot="sidebar-icon"
    >
      <IconComponent />
    </span>
  );
}
