import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import {
  Sidebar,
  SIDEBAR_ICON_NAMES,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarIcon,
  type SidebarIconName,
  SidebarInset,
  SidebarLogo,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from '@/shared/ui/sidebar';
import { Typography } from '@/shared/ui/Typography';

const NAV_ITEMS: {
  count?: number;
  icon: SidebarIconName;
  id: string;
  label: string;
}[] = [
  { icon: 'dashboard', id: 'dashboard', label: 'Dashboard' },
  { count: 24, icon: 'email', id: 'email-logs', label: 'Email Logs' },
  { icon: 'sms', id: 'sms-logs', label: 'SMS Logs' },
  { icon: 'users', id: 'users', label: 'Users' },
];

const FOOTER_ITEMS: { icon: SidebarIconName; id: string; label: string }[] = [
  { icon: 'contact', id: 'support', label: 'Contact Support' },
  { icon: 'settings', id: 'settings', label: 'Settings' },
  { icon: 'logout', id: 'logout', label: 'Logout' },
];

function MenuButton({
  count,
  icon,
  isActive = false,
  disabled,
  force,
  label,
  onClick,
}: {
  count?: number;
  disabled?: boolean;
  force?: 'focus' | 'hover' | 'pressed';
  icon: SidebarIconName;
  isActive?: boolean;
  label: string;
  onClick?: () => void;
}) {
  return (
    <SidebarMenuButton
      data-force={force}
      disabled={disabled}
      isActive={isActive}
      onClick={onClick}
      tooltip={label}
    >
      <SidebarIcon active={isActive} name={icon} />
      <span data-slot="sidebar-menu-label">{label}</span>
      {count != null ? <SidebarMenuBadge>{count}</SidebarMenuBadge> : null}
    </SidebarMenuButton>
  );
}

function Profile() {
  return (
    <div className="flex items-center gap-[12px] px-[16px] py-[8px] group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-[16px]">
      <Avatar alt="Sara Kruger" size="40" src="/images/avatar/female.png" />
      <div className="min-w-0 group-data-[collapsible=icon]:hidden">
        <Typography
          as="p"
          className="truncate text-fg-default"
          fontWeight="semibold"
          variant="body2"
        >
          Sara Kruger
        </Typography>
        <Typography as="p" className="truncate text-fg-secondary" variant="caption">
          Admin
        </Typography>
      </div>
    </div>
  );
}

function AppSidebar({ activeId, onSelect }: { activeId: string; onSelect: (id: string) => void }) {
  return (
    <Sidebar collapsible="icon">
      <div className="flex min-h-0 flex-1 flex-col">
        <SidebarHeader>
          <SidebarLogo />
          <SidebarTrigger />
        </SidebarHeader>
        <SidebarSeparator />
        <Profile />
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <MenuButton
                  icon="dashboard"
                  isActive={activeId === 'dashboard'}
                  label="Dashboard"
                  onClick={() => onSelect('dashboard')}
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Operations</SidebarGroupLabel>
            <SidebarMenu>
              {NAV_ITEMS.slice(1, 6).map((item) => (
                <SidebarMenuItem key={item.id}>
                  <MenuButton
                    count={item.count}
                    icon={item.icon}
                    isActive={activeId === item.id}
                    label={item.label}
                    onClick={() => onSelect(item.id)}
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Users</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <MenuButton
                  icon="users"
                  isActive={activeId === 'users'}
                  label="Users"
                  onClick={() => onSelect('users')}
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </div>
      <SidebarFooter>
        <SidebarMenu>
          {FOOTER_ITEMS.map((item) => (
            <SidebarMenuItem key={item.id}>
              <MenuButton
                icon={item.icon}
                isActive={activeId === item.id}
                label={item.label}
                onClick={() => onSelect(item.id)}
              />
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function AppShellExample() {
  const [activeId, setActiveId] = useState('users');

  return (
    <div
      className={[
        'relative h-[480px] w-full overflow-hidden rounded-md border border-subtle',
        // Sidebar uses fixed + h-svh; keep the demo pinned inside this frame.
        '[transform:translateZ(0)]',
        '[&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full',
      ].join(' ')}
    >
      <SidebarProvider className="h-full min-h-0!">
        <AppSidebar activeId={activeId} onSelect={setActiveId} />
        <SidebarInset>
          <div className="flex items-center gap-[8px] border-b border-subtle bg-bg-raised p-[16px] md:hidden">
            <SidebarTrigger />
            <Typography fontWeight="semibold" variant="body2">
              Menu
            </Typography>
          </div>
          <div className="flex flex-1 flex-col gap-[12px] p-[24px]">
            <Typography fontWeight="semibold" variant="h6">
              {NAV_ITEMS.concat(FOOTER_ITEMS).find((item) => item.id === activeId)?.label ??
                'Overview'}
            </Typography>
            <Typography className="text-fg-secondary" variant="body3">
              Click a sidebar item to change the active state. Icons switch to the duotone active
              treatment from Figma.
            </Typography>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

const STATE_CELLS: {
  badge?: number;
  disabled?: boolean;
  force?: 'focus' | 'hover' | 'pressed';
  id: string;
  isActive?: boolean;
  label: string;
}[] = [
  { id: 'default', label: 'Default' },
  { force: 'hover', id: 'hover', label: 'Hover' },
  { force: 'pressed', id: 'pressed', label: 'Pressed' },
  { force: 'focus', id: 'focus', label: 'Focus' },
  { id: 'current', isActive: true, label: 'Current' },
  { force: 'hover', id: 'current-hover', isActive: true, label: 'Current + hover' },
  { disabled: true, id: 'disabled', label: 'Disabled' },
  { badge: 4, id: 'badge', label: 'With badge' },
];

function Cell({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <div className="flex w-60 flex-col gap-[6px]">
      <Typography className="text-fg-secondary" variant="caption">
        {caption}
      </Typography>
      <div className="rounded-md bg-bg-canvas p-[8px]">{children}</div>
    </div>
  );
}

function ItemStatesExample() {
  return (
    <div className="flex flex-wrap gap-[16px]">
      {STATE_CELLS.map((cell) => (
        <DsCase id={`Sidebar-item-${cell.id}`} key={cell.id}>
          <Cell caption={cell.label}>
            <SidebarMenu>
              <SidebarMenuItem>
                <MenuButton
                  count={cell.badge}
                  disabled={cell.disabled}
                  force={cell.force}
                  icon={cell.badge ? 'email' : 'dashboard'}
                  isActive={cell.isActive}
                  label={cell.badge ? 'Inbox' : 'Projects'}
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </Cell>
        </DsCase>
      ))}
      <DsCase id="Sidebar-item-level-2">
        <Cell caption="Level 2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="sm">
                <span>Archived</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </Cell>
      </DsCase>
      <DsCase id="Sidebar-item-level-2-current">
        <Cell caption="Level 2 current">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive size="sm">
                <span>Active</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </Cell>
      </DsCase>
    </div>
  );
}

function StaticSidebar({ collapsed }: { collapsed?: boolean }) {
  return (
    <div
      className={`group flex flex-col gap-[16px] rounded-lg bg-bg-canvas p-[12px] ${collapsed ? 'w-18' : 'w-60'}`}
      data-collapsible={collapsed ? 'icon' : undefined}
    >
      <div
        className={`flex items-center gap-[8px] p-[8px] ${collapsed ? 'justify-center px-0' : ''}`}
      >
        <Avatar alt="SaaS Temp" size="40" src="/images/avatar/female.png" />
        {collapsed ? null : (
          <div className="min-w-0">
            <Typography as="p" className="truncate" fontWeight="semibold" variant="body2">
              SaaS Temp
            </Typography>
            <Typography as="p" className="truncate text-fg-secondary" variant="caption">
              Super Admin
            </Typography>
          </div>
        )}
      </div>
      <SidebarMenu>
        {collapsed ? null : <SidebarGroupLabel>Platform</SidebarGroupLabel>}
        <SidebarMenuItem>
          <MenuButton icon="dashboard" label="Overview" />
        </SidebarMenuItem>
        <SidebarMenuItem>
          <MenuButton icon="users" isActive label="Accounts" />
        </SidebarMenuItem>
        <SidebarMenuItem>
          <MenuButton count={4} icon="email" label="Inbox" />
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarMenu>
        {collapsed ? null : <SidebarGroupLabel>Workspace</SidebarGroupLabel>}
        <SidebarMenuItem>
          <MenuButton icon="settings" label="Settings" />
        </SidebarMenuItem>
        <SidebarMenuItem>
          <MenuButton icon="logout" label="Sign out" />
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}

function WidthsExample() {
  return (
    <div className="flex flex-wrap items-start gap-[24px]">
      <DsCase id="Sidebar-expanded">
        <StaticSidebar />
      </DsCase>
      <DsCase id="Sidebar-rail">
        <StaticSidebar collapsed />
      </DsCase>
    </div>
  );
}

function IconStatesExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-[12px] sm:grid-cols-3 md:grid-cols-4">
      {SIDEBAR_ICON_NAMES.map((name) => (
        <div
          className="flex flex-col items-center gap-[8px] rounded-sm border border-subtle bg-bg-raised p-[12px]"
          key={name}
        >
          <div className="flex items-center gap-[12px]">
            <SidebarIcon name={name} />
            <SidebarIcon active name={name} />
          </div>
          <Typography className="capitalize text-fg-secondary" variant="caption">
            {name}
          </Typography>
        </div>
      ))}
    </div>
  );
}

export function SidebarSection() {
  return (
    <ComponentSection
      description="Collapsible app navigation with grouped items, count badges, and DS icons that switch to the active treatment."
      id="sidebar"
      title="Sidebar"
    >
      <Example
        contentClassName="w-full p-0"
        description="Logo, profile, grouped links, and footer. Users starts selected. The nav list uses the custom scrollbar when it overflows."
        title="App sidebar"
      >
        <AppShellExample />
      </Example>
      <Example
        contentClassName="w-full"
        description="Expanded is 240px; the icon rail is 72px with labels hidden. The current item is a white raised pill on the canvas."
        title="Expanded and icon rail"
      >
        <WidthsExample />
      </Example>
      <Example
        contentClassName="w-full"
        description="Forced states: default, hover (lavender tint, icon fills and grows 8%), pressed, focus ring, current, current + hover, disabled, badge, level 2."
        title="Nav item states"
      >
        <ItemStatesExample />
      </Example>
      <Example
        contentClassName="w-full"
        description="Regular outline to duotone: the glyph fills with the primary tint and scales 8% over the base duration."
        title="Icon states"
      >
        <IconStatesExample />
      </Example>
    </ComponentSection>
  );
}
