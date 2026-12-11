import { useCallback, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { BOOK_CALL_URL, SITE_NAV_LINKS } from '@/shared/site';

import { SiteLogo } from './SiteLogo';
import { SiteMobileMenu, SiteMobileMenuToggle, useCloseOnDesktop } from './SiteMobileMenu';

export function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useCloseOnDesktop(menuOpen, closeMenu);

  return (
    <header className="absolute inset-x-5 top-5 z-(--z-sticky) mx-auto max-w-site-nav">
      <Entrance
        className={cn(
          'relative flex h-[72px] items-center justify-between rounded-2xl border border-site-glass-stroke bg-site-glass-4 py-4 pr-4 pl-5 backdrop-blur-site-xl',
          menuOpen && 'z-60',
        )}
        kind="drop"
      >
        <SiteLogo />
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {SITE_NAV_LINKS.map((link) => (
            <a
              className="rounded-xs font-site-mono text-site-label-sm font-medium text-fg-inverse uppercase outline-none transition-colors duration-base ease-standard hover:text-site-brand-lighter focus-visible:[box-shadow:var(--shadow-focus)]"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CtaButton
            className="hidden [--_bd:transparent] [--_bg:var(--color-site-glass-20)] lg:inline-flex"
            href={BOOK_CALL_URL}
            size="md"
            variant="site-glass"
          >
            Book a call
          </CtaButton>
          <SiteMobileMenuToggle onToggle={() => setMenuOpen((value) => !value)} open={menuOpen} />
        </div>
      </Entrance>
      <SiteMobileMenu onClose={closeMenu} open={menuOpen} />
    </header>
  );
}
