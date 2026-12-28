import { useId } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { HeightCollapse } from '@/shared/motion/reveal';
import { externalLinkProps, SiteIcon, type SiteNavGroup, UI_ICONS } from '@/shared/site';

const ROW_CLASS =
  'flex w-full items-center justify-between gap-3 rounded-xs py-1 font-label text-body-lg font-medium text-white uppercase outline-none focus-visible:[box-shadow:var(--shadow-focus)]';

interface SiteMobileNavGroupProps {
  group: SiteNavGroup;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

export function SiteMobileNavGroup({ group, onNavigate, onToggle, open }: SiteMobileNavGroupProps) {
  const panelId = useId();

  return (
    <div>
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className={cn(ROW_CLASS, 'cursor-pointer', open && 'text-primary-light')}
        onClick={onToggle}
        type="button"
      >
        {group.label}
        <SiteIcon
          className={cn('transition-transform duration-base ease-standard', open && 'rotate-180')}
          icon={UI_ICONS.caretDown}
        />
      </button>
      <HeightCollapse id={panelId} open={open}>
        <ul className="flex flex-col gap-1 pt-3 pb-1">
          {group.links.map((link) => (
            <li key={link.href}>
              <Link
                className="flex items-center gap-3 rounded-xl p-2 text-body-lg text-white outline-none hover:bg-white-a10 focus-visible:[box-shadow:var(--shadow-focus)]"
                to={link.href}
                onClick={onNavigate}
                {...externalLinkProps(link.external)}
              >
                {link.icon ? (
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white-a10 bg-white-a10 text-primary-light">
                    <SiteIcon icon={link.icon} />
                  </span>
                ) : null}
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              className="flex items-center justify-between rounded-xl px-2 py-2 font-label text-body-base font-medium text-primary-light uppercase outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
              to={group.viewAll.href}
              onClick={onNavigate}
            >
              {group.viewAll.label}
              <span aria-hidden>→</span>
            </Link>
          </li>
        </ul>
      </HeightCollapse>
    </div>
  );
}
