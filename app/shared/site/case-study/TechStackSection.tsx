import type { ReactNode } from 'react';

import { TechTile } from '@/shared/motion/reveal/tech-tile';

import { CaseContainer } from './CaseContainer';

export type TechStackItem = {
  /** Token or CSS colour for the glow. */
  glow: string;
  icon: ReactNode;
  /** The glow is a light colour: the fan draws a dark logo and text on it. */
  light?: boolean;
  name: string;
  category: string;
};

export type TechStackSectionProps = {
  label?: string;
  items: readonly TechStackItem[];
};

/** Rounded dark panel with a row of glowing tech tiles (4 across, 2 below 700px). */
export function TechStackSection({ items, label = 'Tech stack' }: TechStackSectionProps) {
  return (
    <CaseContainer className="bg-white pt-(--section-gap) pb-0 dark:bg-neutral-2200">
      <div className="relative overflow-hidden rounded-5xl bg-neutral-2200 p-[clamp(--spacing(7),4vw,--spacing(14))] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_12%_110%,var(--color-brand-bliv-a60),transparent_70%),radial-gradient(60%_70%_at_90%_-10%,var(--color-warning-600-a45),transparent_70%),radial-gradient(40%_40%_at_50%_-10%,var(--color-primary-550-a35),transparent_75%)]"
        />
        <h2 className="relative m-0 mb-[clamp(--spacing(6),3vw,--spacing(10))] text-center font-label text-body-sm leading-4 font-normal tracking-[0.1em] text-success-150 uppercase">
          {label}
        </h2>
        <ul className="relative m-0 grid list-none grid-cols-2 gap-[clamp(--spacing(3),1.8vw,--spacing(6))] p-0 700:grid-cols-4">
          {items.map((item, index) => (
            <li key={item.name}>
              <TechTile
                glow={item.glow}
                icon={item.icon}
                index={index}
                name={item.name}
                category={item.category}
              />
            </li>
          ))}
        </ul>
      </div>
    </CaseContainer>
  );
}
