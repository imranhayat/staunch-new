import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';
import { externalLinkProps, SiteIcon, type SiteNavGroup } from '@/shared/site';

interface SiteNavPanelProps {
  group: SiteNavGroup;
  /** Called when a link is chosen, so the host can close itself. */
  onNavigate: () => void;
}

/** Heading, link grid and "view all" row of one submenu. The host supplies the surface and the position. */
export function SiteNavPanel({ group, onNavigate }: SiteNavPanelProps) {
  const wide = group.links.length > 4;

  return (
    <>
      <p className="px-3 pt-2 pb-3 font-label text-body-base text-neutral-300 uppercase">
        {group.heading}
      </p>
      <ul className={cn('grid gap-1', wide && 'sm:grid-cols-2')}>
        {group.links.map((link) => (
          <li key={link.href}>
            <Link
              prefetch="intent"
              className="flex items-center gap-3 rounded-xl p-2 text-body-lg text-white outline-none transition-colors duration-base ease-standard hover:bg-white-a10 focus-visible:bg-white-a10 focus-visible:[box-shadow:var(--shadow-focus)]"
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
      </ul>
      <Link
        prefetch="intent"
        className="mt-2 flex items-center justify-between border-t border-white-a10 px-3 pt-4 pb-2 font-label text-body-base font-medium text-primary-light uppercase outline-none transition-colors duration-base ease-standard hover:text-white focus-visible:[box-shadow:var(--shadow-focus)]"
        to={group.viewAll.href}
        onClick={onNavigate}
      >
        {group.viewAll.label}
        <span aria-hidden>→</span>
      </Link>
    </>
  );
}
