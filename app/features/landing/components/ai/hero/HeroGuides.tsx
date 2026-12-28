import { cn } from '@/shared/lib/utils';

const BRACKET = 'absolute size-3 border-white-a35';

/** Frame hairlines and the four corner marks where they cross. Decorative, desktop only. */
export function HeroGuides() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-24 bottom-2.5 z-1 hidden lg:block"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-white-a10" />
      <div className="absolute inset-x-0 bottom-19 h-px bg-white-a10" />
      <div className="relative mx-(--page-gutter) h-full 1440:mx-auto 1440:max-w-content">
        <div className="absolute inset-y-0 left-0 w-px bg-white-a10" />
        <div className="absolute inset-y-0 right-0 w-px bg-white-a10" />
        <div className="absolute inset-x-0 top-0 bottom-19">
          <span className={cn(BRACKET, '-top-2 -left-2 border-r border-b')} />
          <span className={cn(BRACKET, '-top-2 -right-2 border-b border-l')} />
          <span className={cn(BRACKET, '-bottom-2 -left-2 border-t border-r')} />
          <span className={cn(BRACKET, '-right-2 -bottom-2 border-t border-l')} />
        </div>
      </div>
    </div>
  );
}
