import { useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import type { LoopPlayback } from '../../types';
import { MvpCard } from './MvpCard';
import { PatientsCard } from './PatientsCard';
import { SalesCard } from './SalesCard';

export function HeroLoopCard({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();

  let playback: LoopPlayback = 'pause';
  if (reduced) playback = 'static';
  else if (inView) playback = 'play';

  return (
    <div
      aria-hidden
      className={`relative h-[200px] w-[240px] overflow-hidden rounded-2xl ${className ?? ''}`}
      ref={ref}
    >
      <MvpCard playback={playback} />
      <SalesCard playback={playback} />
      <PatientsCard playback={playback} />
    </div>
  );
}
