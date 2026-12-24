import { useInView } from 'motion/react';
import { useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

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
      className={`relative h-50 w-60 overflow-hidden rounded-2xl ${className ?? ''}`}
      data-testid="hero-loop"
      ref={ref}
    >
      <MvpCard playback={playback} />
      <SalesCard playback={playback} />
      <PatientsCard playback={playback} />
    </div>
  );
}
