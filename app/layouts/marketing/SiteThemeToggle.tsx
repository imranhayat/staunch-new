import { MoonIcon } from '@phosphor-icons/react/Moon';
import { SunIcon } from '@phosphor-icons/react/Sun';

import type { NavTone } from '@/shared/layout';
import { setThemePreference, useResolvedTheme } from '@/shared/lib/theme';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

interface SiteThemeToggleProps {
  tone?: NavTone;
}

/** Small icon button in the navbar that flips the whole site between light and dark. */
export function SiteThemeToggle({ tone = 'on-dark' }: SiteThemeToggleProps) {
  const dark = useResolvedTheme() === 'dark';

  return (
    <Button
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        tone === 'on-light' &&
          '[--_bd:transparent] [--_bg:var(--color-neutral-2200)] [--_fg:var(--color-white)]',
      )}
      onClick={() => setThemePreference(dark ? 'light' : 'dark')}
      size="icon-md"
      variant="site-glass"
    >
      <MoonIcon aria-hidden className="dark:hidden" size={18} weight="bold" />
      <SunIcon aria-hidden className="hidden dark:block" size={18} weight="bold" />
    </Button>
  );
}
