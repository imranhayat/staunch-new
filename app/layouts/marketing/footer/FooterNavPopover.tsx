import { type ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';
import { NAV_PANELS, type SITE_NAV } from '@/shared/site';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';

import { NAV_PANEL_SURFACE_CLASS, navPanelWidth } from '../nav-styles';
import { SiteNavIndustriesPanel } from '../SiteNavIndustriesPanel';
import { SiteNavPanel } from '../SiteNavPanel';
import { SiteNavServicesPanel } from '../SiteNavServicesPanel';

export type FooterNavGroupItem = Extract<(typeof SITE_NAV)[number], { links: unknown }>;

type FooterNavPopoverProps = {
  group: FooterNavGroupItem;
  onOpenChange: ComponentProps<typeof Popover>['onOpenChange'];
  open: boolean;
  trigger: React.ReactNode;
};

/** The footer menu panel. Kept in its own file so the popover library loads when a visitor first reaches for it. */
export function FooterNavPopover({ group, onOpenChange, open, trigger }: FooterNavPopoverProps) {
  const content = NAV_PANELS[group.label];
  const close = () => onOpenChange?.(false);

  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(
          NAV_PANEL_SURFACE_CLASS,
          navPanelWidth(group),
          'z-(--z-dropdown) border shadow-none',
          // From 1024px up the footer opens the same panels as the navbar.
          content?.kind === 'services' &&
            'lg:w-240 lg:max-w-[calc(100vw-(--spacing(16)))] lg:rounded-3xl lg:bg-neutral-2200/98 lg:p-2.5 lg:shadow-float',
          content?.kind === 'industries' &&
            'lg:w-275 lg:max-w-[calc(100vw-(--spacing(16)))] lg:rounded-3xl lg:border-0 lg:bg-white lg:p-0 lg:text-neutral-1900 lg:shadow-float dark:lg:border dark:lg:border-white-a10 dark:lg:bg-neutral-2200 dark:lg:text-white',
        )}
        collisionPadding={16}
        sideOffset={12}
      >
        <div className={cn(content && 'lg:hidden')}>
          <SiteNavPanel group={group} onNavigate={close} />
        </div>
        {content?.kind === 'services' ? (
          <div className="hidden lg:block">
            <SiteNavServicesPanel
              heading={content.heading}
              items={content.items}
              onNavigate={close}
            />
          </div>
        ) : null}
        {content?.kind === 'industries' ? (
          <div className="hidden lg:block">
            <SiteNavIndustriesPanel
              heading={content.heading}
              items={content.items}
              onNavigate={close}
            />
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
