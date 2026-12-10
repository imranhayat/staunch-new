import { cn } from '@/shared/lib/utils';
import { LoaderIcon } from '@/shared/ui/icons';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerTone = 'default' | 'primary' | 'inherit';

const BASE_CLASS = [
  '[--_spin:800ms]',
  String.raw`animate-[\_spin_var(--_spin)_var(--ease-linear)_infinite]`,
].join(' ');

const SIZE_CLASS: Record<SpinnerSize, string> = {
  sm: 'data-[size=sm]:size-icon-sm',
  md: '',
  lg: 'data-[size=lg]:size-icon-lg',
};

const TONE_CLASS: Record<SpinnerTone, string> = {
  default: 'text-fg-default',
  primary: 'text-fg-primary',
  inherit: 'text-inherit',
};

/** Rotating loader. `inherit` (default) takes the surrounding text colour. */
export function Spinner({
  'aria-label': ariaLabel = 'Loading',
  className,
  size = 'md',
  tone = 'inherit',
}: {
  'aria-label'?: string;
  className?: string;
  size?: SpinnerSize;
  tone?: SpinnerTone;
}) {
  return (
    <LoaderIcon
      aria-label={ariaLabel}
      className={cn(BASE_CLASS, SIZE_CLASS[size], TONE_CLASS[tone], className)}
      data-size={size === 'md' ? undefined : size}
      data-slot="spinner"
      data-tone={tone === 'inherit' ? undefined : tone}
      role="status"
    />
  );
}
