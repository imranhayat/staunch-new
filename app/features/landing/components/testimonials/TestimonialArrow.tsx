import { CarouselNext, CarouselPrevious } from '@/shared/ui/carousel';

const arrowClass =
  'relative m-0 inset-auto size-16 rounded-full border-0 bg-site-arrow text-site-text-dark shadow-none hover:bg-site-brand-light active:bg-site-overlay-brand-pressed focus-visible:[box-shadow:var(--shadow-focus)] aria-disabled:bg-site-arrow-disabled aria-disabled:text-site-text-dark [&_svg]:size-6!';

export function TestimonialArrow({ direction }: { direction: 'next' | 'previous' }) {
  const Control = direction === 'next' ? CarouselNext : CarouselPrevious;

  return <Control className={arrowClass} />;
}
