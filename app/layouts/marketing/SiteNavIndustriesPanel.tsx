import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';

import type { NavIndustryItem } from '@/shared/site';
import { useReducedMotion } from '@/shared/ui/motion';

import { moveNavFocus, NAV_ITEM_ATTR } from './nav-panel-focus';

interface SiteNavIndustriesPanelProps {
  heading: string;
  items: readonly NavIndustryItem[];
  onNavigate: () => void;
}

/** Light card with the core industries side by side. */
export function SiteNavIndustriesPanel({
  heading,
  items,
  onNavigate,
}: SiteNavIndustriesPanelProps) {
  const reduced = useReducedMotion();

  return (
    <div
      role="presentation"
      className="flex flex-col gap-6 px-11 pt-7.5 pb-9"
      onKeyDown={(event) => moveNavFocus(event, 'horizontal')}
    >
      <p className="font-label text-body-sm text-neutral-700 uppercase dark:text-neutral-300">
        {heading}
      </p>
      <ul aria-label={heading} className="grid grid-cols-3 gap-16">
        {items.map((item, index) => (
          <motion.li
            animate={{ opacity: 1, y: 0 }}
            className="relative"
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            key={item.href}
            transition={{ delay: reduced ? 0 : 0.08 + index * 0.07, duration: reduced ? 0 : 0.4 }}
          >
            {index > 0 ? (
              <span
                aria-hidden
                className="absolute inset-y-0 -left-8 w-px bg-neutral-250 dark:bg-white-a10"
              />
            ) : null}
            <Link
              prefetch="intent"
              className="group flex flex-col gap-4 rounded-xl outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
              to={item.href}
              onClick={onNavigate}
              {...{ [NAV_ITEM_ATTR]: '' }}
            >
              <span
                className="flex aspect-[8/5] items-center justify-center overflow-hidden rounded-2xl bg-neutral-2200 bg-radial-glow [--radial-glow-rx:--spacing(52)] [--radial-glow-ry:--spacing(44)] [--radial-glow-y:--spacing(14)]"
                style={{ '--radial-glow-color': item.glow } as CSSProperties}
              >
                <img
                  alt={item.image.alt}
                  className="size-full object-contain p-2 transition-transform duration-slow ease-standard group-hover:scale-105"
                  height={item.image.height}
                  loading="lazy"
                  src={item.image.src}
                  width={item.image.width}
                />
              </span>
              <span className="font-display text-heading-md font-medium text-neutral-1900 dark:text-white transition-colors duration-base ease-standard group-hover:text-primary">
                {item.label}
              </span>
              <span className="text-body-base text-neutral-600">{item.description}</span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
