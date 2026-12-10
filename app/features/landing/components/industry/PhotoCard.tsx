import { cn } from '@/shared/lib/utils';

import { RimCard } from './RimCard';

interface PhotoCardProps {
  className?: string;
  /** Classes placing the picture inside the 317x338 surface. */
  imageClassName: string;
  src: string;
  title: string;
  titleClassName?: string;
}

/** Light feature card with a short dark title over a photo that bleeds off the bottom. */
export function PhotoCard({
  className,
  imageClassName,
  src,
  title,
  titleClassName,
}: PhotoCardProps) {
  return (
    <RimCard
      className={cn('min-h-[340px] lg:h-[348px]', className)}
      innerClassName="bg-site-card-navy"
    >
      <img
        alt=""
        aria-hidden
        className={cn('absolute max-w-none', imageClassName)}
        loading="lazy"
        src={src}
      />
      <h3
        className={cn(
          'absolute top-[19px] max-w-[271px] font-site-heading text-site-heading-md font-semibold text-site-text-dark',
          titleClassName ?? 'left-[23px]',
        )}
      >
        {title}
      </h3>
    </RimCard>
  );
}
