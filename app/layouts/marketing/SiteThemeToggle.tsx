import { MoonIcon } from '@phosphor-icons/react/Moon';
import { SunIcon } from '@phosphor-icons/react/Sun';

import { setThemePreference, useResolvedTheme } from '@/shared/lib/theme';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

interface SiteThemeToggleProps {
  className?: string;
}

const trackClass = [
  'h-10 w-17 justify-start rounded-full border-0 px-0 backdrop-blur-lg',
  '[--_bg:transparent] [--_bd:transparent] [--_sh:none] hover:[--_ov:transparent] active:[--_ov:transparent]',
  '[background-image:linear-gradient(160deg,var(--color-white-a40),var(--color-primary-a20))]',
  'shadow-pill-glass dark:[background-image:linear-gradient(160deg,var(--color-white-a10),var(--color-black-a20))]',
  'dark:shadow-pill-glass-dark',
].join(' ');

const knobClass = [
  'pointer-events-none absolute top-1.5 left-1.5 flex size-7 items-center justify-center rounded-full',
  'bg-primary-450 text-white shadow-pill-knob',
  'transition-[translate,background-color] duration-slow ease-standard motion-reduce:transition-none',
  'group-aria-checked/button:translate-x-7 group-aria-checked/button:bg-primary-300',
  'group-aria-checked/button:text-neutral-2200 group-aria-checked/button:shadow-pill-knob-dark',
].join(' ');

/** Glass light/dark switch. Flips the whole site between light and dark; works in any navbar tone. */
export function SiteThemeToggle({ className }: SiteThemeToggleProps) {
  const dark = useResolvedTheme() === 'dark';

  return (
    <Button
      aria-checked={dark}
      aria-label="Dark mode"
      className={cn(trackClass, className)}
      onClick={() => setThemePreference(dark ? 'light' : 'dark')}
      role="switch"
      size="icon-md"
      variant="ghost"
    >
      <span aria-hidden className={knobClass}>
        <SunIcon className="dark:hidden" size={14} weight="fill" />
        <MoonIcon className="hidden dark:block" size={14} weight="fill" />
      </span>
    </Button>
  );
}
