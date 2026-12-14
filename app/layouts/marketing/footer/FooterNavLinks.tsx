import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { isNavGroup, SITE_NAV, SiteIcon, UI_ICONS } from '@/shared/site';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';

import { NAV_PANEL_SURFACE_CLASS, navPanelWidth } from '../nav-styles';
import { SiteNavPanel } from '../SiteNavPanel';
import { FOOTER_LINK_CLASS } from './footer-content';

function FooterNavGroup({
  group,
}: {
  group: Extract<(typeof SITE_NAV)[number], { links: unknown }>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            FOOTER_LINK_CLASS,
            'flex cursor-pointer items-center gap-2',
            open && 'text-fg-inverse',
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
        )}
        collisionPadding={16}
        sideOffset={12}
      >
        <SiteNavPanel group={group} onNavigate={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  );
}

export function FooterNavLinks({ label }: { label: string }) {
  return (
    <nav aria-label="Footer" className="flex flex-col gap-2">
      <p className="text-site-body-lg font-medium">{label}</p>
      <ul className="flex flex-wrap gap-x-8 gap-y-2">
        {SITE_NAV.map((item) => (
          <li key={item.label}>
            {isNavGroup(item) ? (
              <FooterNavGroup group={item} />
            ) : (
              <a
                className={FOOTER_LINK_CLASS}
                href={item.href}
                {...(item.external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
