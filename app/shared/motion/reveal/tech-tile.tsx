import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

export type TechTileProps = {
  /** Glow and hover-border colour: a CSS colour or token, e.g. `var(--color-site-cs-tile-react)`. */
  glow: string;
  /** The glyph (an `<svg>` using `fill-current`). */
  icon: ReactNode;
  name: string;
  /** Small caption under the name, e.g. `Framework`. */
  category: string;
  /** Position in the row: later tiles start their rise a little later. */
  index?: number;
  className?: string;
};

/**
 * Frosted square tile with a coloured glow (catalog name: tech-tile). It rises in with the scroll, staggered by `index`;
 * hover lifts it 8px, brightens the glow, turns the border to the glow colour and tilts the icon. Static under reduced motion.
 */
export function TechTile({ className, glow, icon, index = 0, name, category }: TechTileProps) {
  return (
    <ScrollReveal range={[index * 0.05, 0.55 + index * 0.05]}>
      <div
        className={cn(
          'group/tile relative flex aspect-square flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[28px] border border-site-glass-14 bg-linear-to-br from-site-glass-10 to-site-glass-4 text-site-bg-light shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_24px_50px_rgb(0_0_0/0.45)] backdrop-blur-[10px] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-(--glow) hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_30px_60px_rgb(0_0_0/0.55),0_0_36px_color-mix(in_srgb,var(--glow)_45%,transparent)]',
          className,
        )}
        style={{ '--glow': glow } as CSSProperties}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_38%,var(--glow),transparent_72%)] opacity-[0.38] transition-opacity duration-500 group-hover/tile:opacity-90"
        />
        <span className="relative flex aspect-square w-[38%] min-w-9 max-w-21 items-center justify-center opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-[1.12] group-hover/tile:-rotate-4 [&_svg]:h-auto [&_svg]:w-full">
          {icon}
        </span>
        <span className="relative text-[clamp(14px,1.4vw,18px)] font-medium tracking-[-0.01em]">
          {name}
        </span>
        <span className="relative font-site-mono text-[11px] tracking-[0.08em] text-site-bg-light/60 uppercase">
          {category}
        </span>
      </div>
    </ScrollReveal>
  );
}
