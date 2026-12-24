import { useEffect, useRef } from 'react';
import { Link } from 'react-router';

import type { NavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { externalLinkProps, isNavGroup, SITE_NAV } from '@/shared/site';

import { NAV_LABEL_CLASS, NAV_LABEL_ON_LIGHT_CLASS } from './nav-styles';
import { SiteNavDropdown } from './SiteNavDropdown';
import { useNavDropdown } from './use-nav-dropdown';

interface SiteNavLinksProps {
  onPanelOpenChange?: (open: boolean) => void;
  tone?: NavTone;
}

export function SiteNavLinks({ onPanelOpenChange, tone = 'on-dark' }: SiteNavLinksProps) {
  const rootRef = useRef<HTMLUListElement>(null);
  const { close, openLabel, setOpenLabel } = useNavDropdown(rootRef);
  const anyOpen = openLabel !== null;

  useEffect(() => {
    onPanelOpenChange?.(anyOpen);
  }, [anyOpen, onPanelOpenChange]);

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-8" ref={rootRef}>
        {SITE_NAV.map((item) =>
          isNavGroup(item) ? (
            <SiteNavDropdown
              group={item}
              key={item.label}
              onClose={close}
              onOpenChange={(open) =>
                setOpenLabel((current) => {
                  if (open) return item.label;
                  return current === item.label ? null : current;
                })
              }
              open={openLabel === item.label}
              tone={tone}
            />
          ) : (
            <li key={item.label}>
              <Link
                prefetch="intent"
                className={cn(NAV_LABEL_CLASS, tone === 'on-light' && NAV_LABEL_ON_LIGHT_CLASS)}
                to={item.href}
                {...externalLinkProps(item.external)}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
