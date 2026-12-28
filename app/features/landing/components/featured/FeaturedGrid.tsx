import {
  FEATURED_FORBES,
  FEATURED_PAYONEER,
  FEATURED_TITLE,
  FEATURED_YAHOO,
} from '../../featured-content';
import { FeaturedCard } from './FeaturedCard';

export function FeaturedGrid() {
  return (
    <section
      aria-labelledby="featured-title"
      className="bg-neutral-2200 px-(--page-gutter) pt-(--section-gap) pb-0 text-white lg:pt-[calc(var(--section-gap)+(--spacing(12)))]"
      id="featured"
    >
      <h2 className="text-center text-h2 font-medium" id="featured-title">
        {FEATURED_TITLE}
      </h2>
      <ul className="mx-auto mt-8 grid w-full max-w-content gap-6 md:mt-10 md:h-138 md:grid-cols-[648fr_456fr] md:grid-rows-2">
        <FeaturedCard
          className="aspect-[648/552] md:row-span-2 md:aspect-auto"
          item={FEATURED_FORBES}
        />
        <FeaturedCard className="aspect-[456/264] md:aspect-auto" item={FEATURED_YAHOO} />
        <FeaturedCard className="aspect-[456/264] md:aspect-auto" item={FEATURED_PAYONEER} />
      </ul>
    </section>
  );
}
