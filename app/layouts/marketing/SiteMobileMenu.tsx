import { ListIcon } from '@phosphor-icons/react/List';

import { BOOK_CALL_URL, SITE_NAME, SITE_NAV_LINKS } from '@/shared/site';
import { Button } from '@/shared/ui/button';
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/sheet';

export function SiteMobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button aria-label="Open menu" className="lg:hidden" size="icon-md" variant="site-glass">
          <ListIcon aria-hidden weight="bold" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" size="md">
        <SheetHeader>
          <SheetTitle>{SITE_NAME}</SheetTitle>
        </SheetHeader>
        <SheetBody>
          <nav aria-label="Primary" className="flex flex-col gap-2">
            {SITE_NAV_LINKS.map((link) => (
              <SheetClose asChild key={link.href}>
                <a
                  className="rounded-sm px-3 py-3 font-site-mono text-site-label-sm text-fg-default uppercase outline-none hover:bg-bg-primary-hover focus-visible:[box-shadow:var(--shadow-focus)]"
                  href={link.href}
                >
                  {link.label}
                </a>
              </SheetClose>
            ))}
          </nav>
          <Button asChild block className="mt-6" size="md" variant="site-primary">
            <a href={BOOK_CALL_URL}>Book a call</a>
          </Button>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
