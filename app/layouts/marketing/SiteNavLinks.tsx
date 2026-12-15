import { useRef } from 'react';

import type { NavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { isNavGroup, SITE_NAV } from '@/shared/site';

import { NAV_LABEL_CLASS, NAV_LABEL_ON_LIGHT_CLASS } from './nav-styles';
import { SiteNavDropdown } from './SiteNavDropdown';
import { useNavDropdown } from './use-nav-dropdown';

export function SiteNavLinks({ tone = 'on-dark' }: { tone?: NavTone }) {
  const rootRef = useRef<HTMLUListElement>(null);
  const { close, openLabel, setOpenLabel } = useNavDropdown(rootRef);

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-8" ref={rootRef}>
        {SITE_NAV.map((item) =>
          isNavGroup(item) ? (
            <SiteNavDropdown
              group={item}
              key={item.label}
              onClose={close}
              onOpenChange={(open) => setOpenLabel(open ? item.label : null)}
              open={openLabel === item.label}
              tone={tone}
            />
          ) : (
            <li key={item.label}>
              <a
                className={cn(NAV_LABEL_CLASS, tone === 'on-light' && NAV_LABEL_ON_LIGHT_CLASS)}
                href={item.href}
                {...(item.external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
              >
                {item.label}
              </a>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
