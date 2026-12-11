import { cn } from '@/shared/lib/utils';

import { RimCard } from './RimCard';

/** Reference width of the card surface the picture box is measured against. */
const SURFACE_WIDTH = 317;

export interface PhotoBox {
  height: number;
  left: number;
  top: number;
  width: number;
}

interface PhotoCardProps {
  className?: string;
  /** Picture box in pixels on the 317px-wide surface; it scales with the card. */
  box: PhotoBox;
  objectFill?: boolean;
  src: string;
  title: string;
  titleClassName?: string;
}

function toContainerWidth(value: number) {
  return `${(value / SURFACE_WIDTH) * 100}cqw`;
}

/** Light feature card with a short dark title over a photo that bleeds off the bottom. */
export function PhotoCard({
  box,
  className,
  objectFill,
  src,
  title,
  titleClassName,
}: PhotoCardProps) {
  return (
    <RimCard
      className={cn('aspect-[327/348]', className)}
      innerClassName="@container bg-site-card-navy"
    >
      <img
        alt=""
        aria-hidden
        className={cn('absolute max-w-none', objectFill && 'object-fill')}
        loading="lazy"
        src={src}
        style={{
          height: toContainerWidth(box.height),
          left: toContainerWidth(box.left),
          top: toContainerWidth(box.top),
          width: toContainerWidth(box.width),
        }}
      />
      <h3
        className={cn(
          'absolute top-[19px] max-w-[271px] font-site-heading text-[length:clamp(1.125rem,7.57cqw,1.5rem)] leading-tight font-semibold text-site-text-dark',
          titleClassName ?? 'left-[23px]',
        )}
      >
        {title}
      </h3>
    </RimCard>
  );
}
