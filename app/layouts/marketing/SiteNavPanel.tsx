import { cn } from '@/shared/lib/utils';
import { SiteIcon, type SiteNavGroup } from '@/shared/site';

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
      <p className="px-3 pt-2 pb-3 font-site-mono text-site-label-sm text-site-text-light uppercase">
        {group.heading}
      </p>
      <ul className={cn('grid gap-1', wide && 'sm:grid-cols-2')}>
        {group.links.map((link) => (
          <li key={link.href}>
            <a
              className="flex items-center gap-3 rounded-xl p-2 text-site-body text-fg-inverse outline-none transition-colors duration-base ease-standard hover:bg-site-overlay-hover focus-visible:bg-site-overlay-hover focus-visible:[box-shadow:var(--shadow-focus)]"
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
      </ul>
      <a
        className="mt-2 flex items-center justify-between border-t border-site-glass-stroke px-3 pt-4 pb-2 font-site-mono text-site-label-sm font-medium text-site-brand-lighter uppercase outline-none transition-colors duration-base ease-standard hover:text-fg-inverse focus-visible:[box-shadow:var(--shadow-focus)]"
        href={group.viewAll.href}
        onClick={onNavigate}
      >
        {group.viewAll.label}
        <span aria-hidden>→</span>
      </a>
    </>
  );
}
