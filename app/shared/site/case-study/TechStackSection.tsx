import type { ReactNode } from 'react';

import { TechTile } from '@/shared/motion/reveal/tech-tile';

import { CaseContainer } from './CaseContainer';

export type TechStackItem = {
  /** Token or CSS colour for the glow. */
  glow: string;
  icon: ReactNode;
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
    <CaseContainer className="max-w-[1360px] bg-site-bg-light pt-[90px] pb-10" width={1384}>
      <div className="relative overflow-hidden rounded-[40px] bg-site-cs-integrations-bg p-[clamp(28px,4vw,56px)] text-site-bg-light">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_12%_110%,rgb(98_84_240/0.6),transparent_70%),radial-gradient(60%_70%_at_90%_-10%,rgb(255_120_60/0.45),transparent_70%),radial-gradient(40%_40%_at_50%_-10%,rgb(120_98_200/0.35),transparent_75%)]"
        />
        <h2 className="relative m-0 mb-[clamp(24px,3vw,40px)] text-center font-site-mono text-[12px] leading-4 font-normal tracking-[0.1em] text-site-cs-lime uppercase">
          {label}
        </h2>
        <ul className="relative m-0 grid list-none grid-cols-2 gap-[clamp(12px,1.8vw,24px)] p-0 min-[700px]:grid-cols-4">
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
