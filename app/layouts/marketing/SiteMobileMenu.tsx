import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import type { NavTone } from '@/shared/layout';
import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { BurgerMorph, MenuDrop } from '@/shared/motion/reveal';
import { BOOK_CALL_URL, externalLinkProps, isNavGroup, SITE_NAME, SITE_NAV } from '@/shared/site';
import { Button } from '@/shared/ui/button';

import { NAV_LABEL_CLASS } from './nav-styles';
import { SiteMobileNavGroup } from './SiteMobileNavGroup';
import { SiteThemeToggle } from './SiteThemeToggle';

export const MOBILE_MENU_ID = 'site-mobile-menu';

const DESKTOP_QUERY = '(min-width: 1024px)';

/** Closes the menu when the viewport grows to the desktop layout, where the inline nav takes over. */
export function useCloseOnDesktop(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [open, onClose]);
}

interface SiteMobileMenuToggleProps {
  open: boolean;
  onToggle: () => void;
  tone?: NavTone;
}

export function SiteMobileMenuToggle({
  onToggle,
  open,
  tone = 'on-dark',
}: SiteMobileMenuToggleProps) {
  return (
    <Button
      aria-controls={MOBILE_MENU_ID}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className={cn(
        'lg:hidden',
        tone === 'on-light' &&
          '[--_bd:transparent] [--_bg:var(--color-neutral-2200)] [--_fg:var(--color-white)]',
      )}
      onClick={onToggle}
      size="icon-md"
      variant="site-glass"
    >
      <BurgerMorph open={open} />
    </Button>
  );
}

interface SiteMobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function SiteMobileMenu({ onClose, open }: SiteMobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <MenuDrop
      ariaLabel={`${SITE_NAME} navigation`}
      className="inset-x-5 top-26 mx-auto max-h-[calc(100dvh---spacing(31))] max-w-extra-wide overflow-y-auto lg:hidden"
      closeLabel="Close menu"
      footer={
        <CtaButton block href={BOOK_CALL_URL} onClick={onClose} size="md" variant="site-primary">
          Book a call
        </CtaButton>
      }
      id={MOBILE_MENU_ID}
      items={[
        ...SITE_NAV.map((item) =>
          isNavGroup(item) ? (
            <SiteMobileNavGroup
              group={item}
              key={item.label}
              onNavigate={onClose}
              onToggle={() =>
                setExpanded((current) => (current === item.label ? null : item.label))
              }
              open={expanded === item.label}
            />
          ) : (
            <Link
              className={cn(NAV_LABEL_CLASS, 'block w-full py-1 text-body-lg')}
              to={item.href}
              key={item.label}
              onClick={onClose}
              {...externalLinkProps(item.external)}
            >
              {item.label}
            </Link>
          ),
        ),
        <div className="flex w-full items-center justify-between py-1" key="theme">
          <span className={cn(NAV_LABEL_CLASS, 'text-body-lg')}>Dark mode</span>
          <SiteThemeToggle />
        </div>,
      ]}
      onClose={onClose}
      open={open}
      scrimClassName="lg:hidden"
    />
  );
}
