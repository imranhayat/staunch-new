import { useId } from 'react';

import { cn } from '@/shared/lib/utils';
import { HeightCollapse } from '@/shared/motion/reveal';
import { SiteIcon, type SiteNavGroup, UI_ICONS } from '@/shared/site';

const ROW_CLASS =
  'flex w-full items-center justify-between gap-3 rounded-xs py-1 font-site-mono text-site-label font-medium text-fg-inverse uppercase outline-none focus-visible:[box-shadow:var(--shadow-focus)]';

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
        className={cn(ROW_CLASS, 'cursor-pointer', open && 'text-site-brand-lighter')}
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
              <a
                className="flex items-center gap-3 rounded-xl p-2 text-site-body text-fg-inverse outline-none hover:bg-site-overlay-hover focus-visible:[box-shadow:var(--shadow-focus)]"
                href={link.href}
                onClick={onNavigate}
              >
                {link.icon ? (
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-site-glass-stroke bg-site-glass-10 text-site-brand-lighter">
                    <SiteIcon icon={link.icon} />
                  </span>
                ) : null}
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="flex items-center justify-between rounded-xl px-2 py-2 font-site-mono text-site-label-sm font-medium text-site-brand-lighter uppercase outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
              href={group.viewAll.href}
              onClick={onNavigate}
            >
              {group.viewAll.label}
              <span aria-hidden>→</span>
            </a>
          </li>
        </ul>
      </HeightCollapse>
    </div>
  );
}
