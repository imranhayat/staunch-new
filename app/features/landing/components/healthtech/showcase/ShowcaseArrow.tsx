import { CaretLeftIcon } from '@phosphor-icons/react/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/CaretRight';

interface ShowcaseArrowProps {
  direction: 'next' | 'previous';
  onClick: () => void;
}

/** Phone-only step button beside the tab icons. */
export function ShowcaseArrow({ direction, onClick }: ShowcaseArrowProps) {
  const Glyph = direction === 'next' ? CaretRightIcon : CaretLeftIcon;

  return (
    <button
      aria-label={direction === 'next' ? 'Next platform' : 'Previous platform'}
      className="grid h-12 w-6 flex-none place-items-center rounded-md bg-white text-neutral-850 focus-visible:outline-none focus-visible:shadow-focus md:hidden dark:bg-neutral-1850 dark:text-neutral-300"
      onClick={onClick}
      type="button"
    >
      <Glyph aria-hidden className="size-icon-md" weight="bold" />
    </button>
  );
}
