import { cn } from '@/shared/lib/utils';

export type CaseSectionHeadingProps = {
  title: string;
  intro: string;
  className?: string;
  /** Classes for the title, e.g. a different size. */
  titleClassName?: string;
};

/** Centered section title and one-line intro for the dark Challenge and Solution sections. */
export function CaseSectionHeading({
  className,
  intro,
  title,
  titleClassName,
}: CaseSectionHeadingProps) {
  return (
    <div className={cn('text-center', className)}>
      <h2
        className={cn(
          'm-0 text-5xl leading-[1.21] font-normal tracking-[-0.03em] text-white',
          titleClassName,
        )}
      >
        {title}
      </h2>
      <p className="mx-auto mt-3.5 mb-0 max-w-190 text-heading-md leading-[1.21] text-neutral-300">
        {intro}
      </p>
    </div>
  );
}
