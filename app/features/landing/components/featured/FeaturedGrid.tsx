import {
  FEATURED_BLIV,
  FEATURED_FORBES,
  FEATURED_PAYONEER,
  FEATURED_STAGE,
  FEATURED_THEATER,
  FEATURED_TITLE,
} from '../../featured-content';
import { FeaturedCard } from './FeaturedCard';

export function FeaturedGrid() {
  return (
    <section
      aria-labelledby="featured-title"
      className="bg-site-surface-dark px-4 py-16 text-fg-inverse md:pt-[101px] md:pb-[101px]"
      id="featured"
    >
      <h2
        className="text-center font-site-heading text-site-display-sm font-medium md:text-site-display"
        id="featured-title"
      >
        {FEATURED_TITLE}
      </h2>
      <div className="mx-auto mt-8 flex w-full max-w-[1128px] flex-col gap-6 md:mt-10">
        <ul className="grid gap-6 md:grid-cols-[648fr_456fr]">
          <FeaturedCard
            className="aspect-[648/615] md:row-span-2 md:aspect-auto"
            item={FEATURED_FORBES}
          />
          <FeaturedCard className="aspect-[456/295]" item={FEATURED_PAYONEER} />
          <FeaturedCard className="aspect-[456/295]" item={FEATURED_BLIV} />
        </ul>
        <ul className="grid gap-6 md:grid-cols-2">
          <FeaturedCard className="aspect-[552/367]" item={FEATURED_STAGE} />
          <FeaturedCard className="aspect-[552/367]" item={FEATURED_THEATER} />
        </ul>
      </div>
    </section>
  );
}
