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
      className="grid size-16 cursor-pointer place-items-center rounded-full bg-site-arrow text-site-text-dark outline-none transition-[background-color,color,transform] duration-200 ease-out hover:bg-site-brand hover:text-fg-inverse focus-visible:[box-shadow:var(--shadow-focus)] active:scale-95 active:bg-site-brand-pressed active:text-fg-inverse motion-reduce:transition-none"
      onClick={onClick}
      type="button"
    >
      <SiteIcon icon={next ? UI_ICONS.caretRight : UI_ICONS.caretLeft} />
    </button>
  );
}
