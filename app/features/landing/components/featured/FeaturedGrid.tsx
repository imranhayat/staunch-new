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
      className="bg-site-surface-dark px-4 py-16 text-fg-inverse md:py-[100px]"
      id="featured"
    >
      <h2
        className="text-center font-site-heading text-site-display-sm font-medium md:text-site-display"
        id="featured-title"
      >
        {FEATURED_TITLE}
      </h2>
      <ul className="mx-auto mt-8 grid w-full max-w-[1128px] gap-6 md:mt-10 md:h-[552px] md:grid-cols-[648fr_456fr] md:grid-rows-2">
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
