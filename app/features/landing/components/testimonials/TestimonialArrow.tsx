import { CarouselNext, CarouselPrevious } from '@/shared/ui/carousel';

const arrowClass =
  'relative m-0 inset-auto size-16 rounded-full border-0 bg-site-arrow text-site-text-dark shadow-none hover:bg-site-brand-light active:bg-site-overlay-brand-pressed focus-visible:[box-shadow:var(--shadow-focus)] aria-disabled:bg-site-arrow-disabled aria-disabled:text-site-text-dark [&_svg]:hidden [&>[data-slot=button-icon]]:absolute before:inline-block before:bg-current before:content-[""]';

const CARET = {
  next: {
    className:
      'before:h-[15.55px] before:w-[8.54px] before:[mask:url(/icons/ui/caret-right.svg)_center/contain_no-repeat]',
    Control: CarouselNext,
  },
  previous: {
    className:
      'before:h-[15.51px] before:w-[8.54px] before:[mask:url(/icons/ui/caret-left.svg)_center/contain_no-repeat]',
    Control: CarouselPrevious,
  },
} as const;

export function TestimonialArrow({ direction }: { direction: 'next' | 'previous' }) {
  const { className, Control } = CARET[direction];

  return <Control className={`${arrowClass} ${className}`} />;
}
