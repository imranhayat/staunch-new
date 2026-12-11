import { useState } from 'react';

import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@/shared/ui/carousel';

import { TESTIMONIALS, TESTIMONIALS_COPY } from '../../closing-content';
import { useCarouselAutoplay } from '../../hooks/useCarouselAutoplay';
import { TestimonialArrow } from './TestimonialArrow';
import { TestimonialCard } from './TestimonialCard';

const AUTOPLAY_DELAY_MS = 5000;

export function TestimonialsSection() {
  const [api, setApi] = useState<CarouselApi>();

  useCarouselAutoplay(api, AUTOPLAY_DELAY_MS);

  return (
    <section
      aria-labelledby="testimonials-title"
      className="overflow-x-clip bg-site-bg-light pt-[60px] pb-20 text-site-text-forest"
      id="testimonials"
    >
      <Carousel
        aria-label="Testimonials"
        className="ps-[max(24px,calc((100%-1128px)/2))] [&_[data-slot=carousel-content]]:relative"
        opts={{ align: 'start', containScroll: 'trimSnaps', duration: 30 }}
        setApi={setApi}
      >
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-6 pe-6 min-[1440px]:pe-[156px]">
          <div>
            <p className="font-site-heading text-[14px] leading-[17px] tracking-[1px] uppercase">
              {TESTIMONIALS_COPY.label}
            </p>
            <h2
              className="pt-2 font-site-heading text-site-hero-sm font-medium md:text-site-display md:tracking-normal"
              id="testimonials-title"
            >
              {TESTIMONIALS_COPY.titleLead}
              <br />
              <span className="text-site-brand">{TESTIMONIALS_COPY.titleAccent}</span>{' '}
              {TESTIMONIALS_COPY.titleTail}
            </h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <TestimonialArrow direction="previous" />
            <TestimonialArrow direction="next" />
          </div>
        </div>
        <CarouselContent className="ml-0 mt-12">
          {TESTIMONIALS.map((item) => (
            <CarouselItem className="basis-[328px] pl-0 pr-6 sm:basis-[344px]" key={item.name}>
              <TestimonialCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
