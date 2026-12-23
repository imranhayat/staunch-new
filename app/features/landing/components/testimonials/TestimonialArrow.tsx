import { SiteIcon, UI_ICONS } from '@/shared/site';

interface TestimonialArrowProps {
  direction: 'next' | 'previous';
  onClick: () => void;
}

/** Round arrow that glides the testimonial marquee by one card. The caret sits dead centre. */
export function TestimonialArrow({ direction, onClick }: TestimonialArrowProps) {
  const next = direction === 'next';

  return (
    <button
      aria-label={next ? 'Next testimonial' : 'Previous testimonial'}
      className="grid size-10 cursor-pointer place-items-center rounded-full sm:size-16 bg-neutral-150 text-neutral-2200 dark:bg-neutral-1600 dark:text-white outline-none transition-[background-color,color,transform] duration-200 ease-out hover:bg-primary hover:text-white focus-visible:[box-shadow:var(--shadow-focus)] active:scale-95 active:bg-primary-pressed active:text-white motion-reduce:transition-none"
      onClick={onClick}
      type="button"
    >
      <SiteIcon icon={next ? UI_ICONS.caretRight : UI_ICONS.caretLeft} />
    </button>
  );
}
