import { useCallback, useRef, useState } from 'react';

import { useNavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { Entrance } from '@/shared/motion/reveal';
import { BOOK_CALL_URL } from '@/shared/site';

import { SiteLogo } from './SiteLogo';
import { SiteMobileMenu, SiteMobileMenuToggle, useCloseOnDesktop } from './SiteMobileMenu';
import { SiteNavLinks } from './SiteNavLinks';
import { SiteNavVeil } from './SiteNavVeil';
import { SiteThemeToggle } from './SiteThemeToggle';

export function SiteNavbar() {
  const headerRef = useRef<HTMLElement>(null);
  const tone = useNavTone(headerRef);
  const onLight = tone === 'on-light';
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useCloseOnDesktop(menuOpen, closeMenu);

  return (
    <header
      className="fixed inset-x-5 top-5 z-(--z-sticky) mx-auto max-w-extra-wide"
      ref={headerRef}
    >
      <Entrance
        className={cn(
          'relative flex h-18 items-center justify-between rounded-2xl border py-4 pr-4 pl-5 backdrop-blur-6xl transition-colors duration-base ease-standard',
          onLight
            ? 'border-white/85 bg-white/70 text-neutral-2200 shadow-float-sm'
            : 'border-white-a10 bg-white-a05',
          menuOpen && 'z-60',
        )}
        kind="drop"
      >
        <SiteLogo tone={tone} />
        <SiteNavLinks onPanelOpenChange={setPanelOpen} tone={tone} />
        <div className="flex items-center gap-2">
          <SiteThemeToggle tone={tone} />
          <CtaButton
            className={cn(
              'hidden lg:inline-flex',
              onLight
                ? '[--_bd:transparent] [--_bg:var(--color-neutral-2200)] [--_fg:var(--color-white)]'
                : '[--_bd:transparent] [--_bg:var(--color-white-a20)]',
            )}
            href={BOOK_CALL_URL}
            size="md"
            variant="site-glass"
          >
            Book a call
          </CtaButton>
          <SiteMobileMenuToggle
            onToggle={() => setMenuOpen((value) => !value)}
            open={menuOpen}
            tone={tone}
          />
        </div>
      </Entrance>
      <SiteNavVeil open={panelOpen} />
      <SiteMobileMenu onClose={closeMenu} open={menuOpen} />
    </header>
  );
}
