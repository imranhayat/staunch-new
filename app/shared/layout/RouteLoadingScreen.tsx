import { cn } from '@/shared/lib/utils';
import { BrandLogo } from '@/shared/ui/brand-logo';
import { LoaderIcon } from '@/shared/ui/icons';

type RouteLoadingScreenProps = {
  showLogo?: boolean;
};

export function RouteLoadingScreen({ showLogo = true }: RouteLoadingScreenProps) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={cn(
        'flex w-full animate-in flex-col items-center justify-center gap-4 bg-bg-canvas fade-in duration-base',
        showLogo ? 'h-dvh' : 'h-full min-h-0 flex-1',
      )}
    >
      {showLogo ? <BrandLogo /> : null}
      <LoaderIcon className="size-icon-lg animate-spin text-fg-primary motion-reduce:animate-none" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
