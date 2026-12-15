import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { type ComponentProps, useContext } from 'react';

import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/badge';
import { Tooltip } from '@/shared/ui/tooltip';

import { SidebarContext } from './sidebar-context';

export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('flex w-full min-w-0 flex-col gap-0.5', className)}
      data-sidebar="menu"
      data-slot="sidebar-menu"
      {...props}
    />
  );
}

export function SidebarMenuItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      className={cn('group/menu-item relative', className)}
      data-sidebar="menu-item"
      data-slot="sidebar-menu-item"
      {...props}
    />
  );
}

const sidebarMenuButtonVariants = cva(
  [
    '[--nav-icon-fill-strong:color-mix(in_oklab,var(--bg-primary)_34%,transparent)]',
    'peer/menu-button relative flex h-control-md w-full cursor-pointer items-center gap-3 overflow-hidden rounded-md',
    'border-0 bg-transparent px-3 text-left text-body-base text-fg-default outline-hidden',
    // The overlay (`--_ov`) is the DS's own: hover and pressed tint it, and `data-force` pins a state for specimens.
    '[--_ov:transparent] bg-[image:linear-gradient(var(--_ov),var(--_ov))] transition-[background-color,color,box-shadow]',
    'hover:[--_ov:var(--state-nav-hover-soft)] active:[--_ov:var(--state-pressed)]',
    'data-[force=hover]:[--_ov:var(--state-nav-hover-soft)] data-[force=pressed]:[--_ov:var(--state-pressed)]',
    'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)] data-[force=focus]:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
    'disabled:pointer-events-none disabled:text-fg-muted disabled:[--_ov:transparent] aria-disabled:pointer-events-none aria-disabled:text-fg-muted aria-disabled:[--_ov:transparent]',
    'group-data-[collapsible=icon]:size-control-md! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0! group-data-[collapsible=icon]:px-0!',
    // Current page: the white raised pill, not a lavender fill.
    'data-active:bg-bg-surface data-active:bg-[image:linear-gradient(var(--_ov),var(--_ov)),linear-gradient(180deg,var(--bg-surface),var(--gradient-secondary-bottom))] data-active:text-fg-default data-active:shadow-md',
    '[&>span:last-child]:truncate group-data-[collapsible=icon]:[&>span:not([data-slot=sidebar-icon])]:sr-only',
    // Duotone at rest (accent stroke, brand fill); hover and the current page deepen the fill and pop the glyph 8%.
    '[&_svg]:size-icon-md [&_svg]:shrink-0 [&_svg]:fill-fill-icon-brand [&_svg]:text-fg-accent',
    '[&_svg]:transition-[transform,fill,color] [&_svg]:duration-(--duration-base) [&_svg]:ease-(--ease-standard)',
    'hover:[&_svg]:scale-[1.08] hover:[&_svg]:fill-(--nav-icon-fill-strong) data-[force=hover]:[&_svg]:scale-[1.08] data-[force=hover]:[&_svg]:fill-(--nav-icon-fill-strong)',
    'data-active:[&_svg]:fill-(--nav-icon-fill-strong)',
  ].join(' '),
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default: 'h-control-md text-body-base',
        lg: 'h-control-lg text-body-lg group-data-[collapsible=icon]:p-0!',
        sm: 'h-control-sm pl-11 text-body-sm text-fg-secondary hover:text-fg-default data-[force=hover]:text-fg-default',
      },
      variant: {
        default: '',
        outline: 'shadow-[inset_0_0_0_var(--border-width)_var(--border-subtle)]',
      },
    },
  },
);

export function SidebarMenuButton({
  asChild = false,
  className,
  isActive = false,
  size = 'default',
  tooltip,
  variant = 'default',
  ...props
}: ComponentProps<'button'> & {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string;
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot.Root : 'button';
  const sidebar = useContext(SidebarContext);
  const collapsedTooltip =
    tooltip && sidebar?.state === 'collapsed' && !sidebar.isMobile ? tooltip : undefined;
  const button = (
    <Comp
      className={cn(sidebarMenuButtonVariants({ size, variant }), className)}
      data-active={isActive || undefined}
      data-sidebar="menu-button"
      data-size={size}
      data-slot="sidebar-menu-button"
      {...props}
      {...(collapsedTooltip ? { 'aria-label': collapsedTooltip } : {})}
    />
  );

  if (!collapsedTooltip) {
    return button;
  }

  return (
    <Tooltip content={collapsedTooltip} delayDuration={0} side="right">
      {button}
    </Tooltip>
  );
}

export function SidebarMenuBadge({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'pointer-events-none ml-auto group-data-[collapsible=icon]:absolute group-data-[collapsible=icon]:-top-0.5 group-data-[collapsible=icon]:-right-0.5 group-data-[collapsible=icon]:ml-0',
        className,
      )}
      data-sidebar="menu-badge"
      data-slot="sidebar-menu-badge"
      {...props}
    >
      <Badge
        className="text-body-sm [--_bg:var(--bg-primary)]! [--_fg:var(--fg-on-primary)]!"
        tone="brand"
      >
        {children}
      </Badge>
    </div>
  );
}
