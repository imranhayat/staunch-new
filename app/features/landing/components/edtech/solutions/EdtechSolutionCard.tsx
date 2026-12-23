import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import type { EdtechSolution } from '../../../edtech-content';
import { useCardReveal } from '../../../hooks/useCardReveal';

interface EdtechSolutionCardProps {
  className?: string;
  delay?: number;
  solution: EdtechSolution;
}

const FRAME_CLASS = {
  dark: 'border-neutral-1350 bg-neutral-2200',
  light: 'border-neutral-750 bg-neutral-1350',
} as const;

/**
 * One solution: a picture with its title and copy. When the card is hovered, focused or tapped the frame turns
 * violet and a dark blur settles over the picture so the copy reads in white. Below 1280px the card stacks (text,
 * then the cropped picture); from 1280px the text sits over the picture.
 */
export function EdtechSolutionCard({ className, delay = 0, solution }: EdtechSolutionCardProps) {
  const dark = solution.tone === 'dark';
  const { handlers, open } = useCardReveal();

  return (
    <Appear className={cn('flex', className)} delay={delay} preset="lift" trigger="in-view">
      <div
        className={cn(
          'group relative flex w-full rounded-3xl border border-solid p-1 transition-colors duration-300 ease-out outline-none focus-visible:shadow-focus motion-reduce:transition-none',
          'data-[open=true]:border-primary data-[open=true]:bg-primary',
          FRAME_CLASS[solution.frame],
        )}
        data-open={open}
        {...handlers}
        // Keyboard users get the same highlight as a pointer: the card takes focus.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <div
          className={cn(
            'relative isolate flex w-full flex-col overflow-hidden rounded-2xl xl:block',
            solution.stackedClassName,
          )}
        >
          <div
            className={cn(
              'relative z-10 p-6 transition-colors duration-300 ease-out group-data-[open=true]:text-white motion-reduce:transition-none xl:absolute xl:p-0',
              dark ? 'text-white' : 'text-neutral-2200 dark:text-white',
              solution.textClassName,
            )}
          >
            <h3
              className={cn(
                'font-display font-semibold',
                solution.titleSize === 'lg'
                  ? 'text-heading-xl font-medium'
                  : 'text-heading-lg leading-7.5',
              )}
            >
              {solution.title}
            </h3>
            {solution.description ? (
              <p
                className={cn(
                  'mt-3 font-display text-body-lg font-medium transition-colors duration-300 ease-out group-data-[open=true]:text-white motion-reduce:transition-none',
                  dark ? 'text-white' : 'text-neutral-850 dark:text-neutral-300',
                )}
              >
                {solution.description}
              </p>
            ) : null}
          </div>
          <div className="flex-1 overflow-hidden xl:absolute xl:inset-0">
            <img
              alt=""
              aria-hidden
              className={cn(
                'block size-full object-cover xl:absolute xl:aspect-auto xl:h-auto xl:max-w-none',
                solution.stackedArtClassName,
                solution.artClassName,
              )}
              decoding="async"
              height={solution.art.height}
              loading="lazy"
              src={solution.art.src}
              width={solution.art.width}
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-b from-neutral-1850/90 via-neutral-1850/50 to-transparent to-60% dark:block xl:bg-linear-to-br xl:to-70%"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-neutral-1850-a55 opacity-0 backdrop-blur-md transition-opacity duration-300 ease-out group-data-[open=true]:opacity-100 motion-reduce:transition-none"
          />
        </div>
      </div>
    </Appear>
  );
}
