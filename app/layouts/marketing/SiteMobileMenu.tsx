import { useEffect } from 'react';

import { RollButton } from '@/shared/motion/button';
import { BurgerMorph, MenuDrop } from '@/shared/motion/reveal';
import { RollLink } from '@/shared/motion/text';
import { BOOK_CALL_URL, SITE_NAME, SITE_NAV_LINKS } from '@/shared/site';
import { Button } from '@/shared/ui/button';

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
}

export function SiteMobileMenuToggle({ onToggle, open }: SiteMobileMenuToggleProps) {
  return (
    <Button
      aria-controls={MOBILE_MENU_ID}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="lg:hidden"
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
  return (
    <MenuDrop
      ariaLabel={`${SITE_NAME} navigation`}
      className="inset-x-5 top-[104px] mx-auto max-w-site-nav lg:hidden"
      closeLabel="Close menu"
      footer={
        <RollButton
          block
          href={BOOK_CALL_URL}
          onClick={onClose}
          pill={false}
          size="md"
          variant="site-primary"
        >
          Book a call
        </RollButton>
      }
      id={MOBILE_MENU_ID}
      items={SITE_NAV_LINKS.map((link) => (
        <RollLink
          className="w-full py-1"
          href={link.href}
          key={link.href}
          label={link.label}
          labelClassName="font-site-mono text-site-label font-medium uppercase"
          onClick={onClose}
        />
      ))}
      onClose={onClose}
      open={open}
      scrimClassName="lg:hidden"
    />
  );
}
