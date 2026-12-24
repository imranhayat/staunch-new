import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { externalLinkProps, isNavGroup, SITE_NAV, SiteIcon, UI_ICONS } from '@/shared/site';

import { FOOTER_LINK_CLASS } from './footer-content';
import type { FooterNavGroupItem } from './FooterNavPopover';

const loadPopover = () => import('./FooterNavPopover');
const FooterNavPopover = lazy(() =>
  loadPopover().then((module) => ({ default: module.FooterNavPopover })),
);

function FooterNavGroup({ group }: { group: FooterNavGroupItem }) {
  const [open, setOpen] = useState(false);
  // The popover library loads when a visitor first reaches for the button, not with the page.
  const [reached, setReached] = useState(false);

  const trigger = (
    <button
      aria-expanded={open}
      aria-haspopup="dialog"
      className={cn(
        FOOTER_LINK_CLASS,
        'flex cursor-pointer items-center gap-2',
        open && 'text-white',
      )}
      data-state={open ? 'open' : 'closed'}
      onClick={
        reached
          ? undefined
          : () => {
              setReached(true);
              setOpen(true);
            }
      }
      onFocus={() => void loadPopover()}
      onPointerEnter={() => void loadPopover()}
      type="button"
    >
      {group.label}
      <SiteIcon
        className={cn('transition-transform duration-base ease-standard', open && 'rotate-180')}
        icon={UI_ICONS.caretDown}
      />
    </button>
  );

  if (!reached) return trigger;

  return (
    <Suspense fallback={trigger}>
      <FooterNavPopover group={group} onOpenChange={setOpen} open={open} trigger={trigger} />
    </Suspense>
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
                prefetch="intent"
                className={FOOTER_LINK_CLASS}
                to={item.href}
                {...externalLinkProps(item.external)}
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
