import { cn } from '@/shared/lib/utils';
import { Appear } from '@/shared/motion/reveal';

import type { EdtechSolution } from '../../../edtech-content';

interface EdtechSolutionCardProps {
  className?: string;
  delay?: number;
  solution: EdtechSolution;
}

/**
 * One solution: a picture with its title and copy. A thin frame turns violet when the card is hovered or focused.
 * Below 1280px the card stacks (text, then the cropped picture); from 1280px the text sits over the picture.
 */
export function EdtechSolutionCard({ className, delay = 0, solution }: EdtechSolutionCardProps) {
  const dark = solution.tone === 'dark';

  return (
    <Appear className={cn('flex', className)} delay={delay} preset="lift" trigger="in-view">
      <div
        className={cn(
          'group/card relative flex w-full rounded-3xl p-1 transition-colors duration-300 ease-out outline-none hover:bg-primary focus-visible:bg-primary focus-visible:shadow-focus motion-reduce:transition-none',
          dark ? 'bg-neutral-1350' : 'bg-neutral-300',
        )}
        // Keyboard users get the same highlight as a pointer: the card takes focus.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <div
          className={cn(
            'relative flex w-full flex-col overflow-hidden rounded-2xl xl:block xl:bg-transparent',
            solution.stackedClassName,
          )}
        >
          <div
            className={cn(
              'relative z-10 p-6 xl:absolute xl:p-0',
              dark ? 'text-fg-inverse' : 'text-neutral-2200',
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
                  'mt-3 font-sans text-body-lg font-medium',
                  dark ? 'text-fg-inverse' : 'text-neutral-850',
                )}
              >
                {solution.description}
              </p>
            ) : null}
          </div>
          <div className="m-3 mt-0 overflow-hidden rounded-xl xl:absolute xl:inset-0 xl:m-0 xl:rounded-none">
            <img
              alt=""
              aria-hidden
              className={cn(
                'block size-full object-cover xl:aspect-auto xl:object-center',
                solution.stackedArtClassName,
              )}
              decoding="async"
              height={solution.art.height}
              loading="lazy"
              src={solution.art.src}
              width={solution.art.width}
            />
          </div>
        </div>
      </div>
    </Appear>
  );
}
