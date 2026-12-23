import { useState } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { isNavGroup, NAV_PANELS, SITE_NAV, SiteIcon, UI_ICONS } from '@/shared/site';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';

import { NAV_PANEL_SURFACE_CLASS, navPanelWidth } from '../nav-styles';
import { SiteNavIndustriesPanel } from '../SiteNavIndustriesPanel';
import { SiteNavPanel } from '../SiteNavPanel';
import { SiteNavServicesPanel } from '../SiteNavServicesPanel';
import { FOOTER_LINK_CLASS } from './footer-content';

function FooterNavGroup({
  group,
}: {
  group: Extract<(typeof SITE_NAV)[number], { links: unknown }>;
}) {
  const [open, setOpen] = useState(false);
  const content = NAV_PANELS[group.label];
  const close = () => setOpen(false);

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            FOOTER_LINK_CLASS,
            'flex cursor-pointer items-center gap-2',
            open && 'text-white',
          )}
          type="button"
        >
          {group.label}
          <SiteIcon
            className={cn('transition-transform duration-base ease-standard', open && 'rotate-180')}
            icon={UI_ICONS.caretDown}
          />
        </button>
      </PopoverTrigger>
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

export function FooterNavLinks({ label }: { label: string }) {
  return (
    <nav aria-label="Footer" className="flex flex-col gap-2">
      <p className="text-heading-sm font-medium">{label}</p>
      <ul className="flex flex-wrap gap-x-8 gap-y-2">
        {SITE_NAV.map((item) => (
          <li key={item.label}>
            {isNavGroup(item) ? (
              <FooterNavGroup group={item} />
            ) : (
              <Link
                className={FOOTER_LINK_CLASS}
                to={item.href}
                {...(item.external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
