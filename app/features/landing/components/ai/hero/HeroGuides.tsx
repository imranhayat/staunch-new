import { cn } from '@/shared/lib/utils';

const BRACKET = 'absolute size-3 border-site-ai-hero-bracket';

/** Frame hairlines and the four corner marks where they cross. Decorative, desktop only. */
export function HeroGuides() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-24 bottom-[9px] z-[1] hidden lg:block"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-site-ai-hero-line" />
      <div className="absolute inset-x-0 bottom-[75px] h-px bg-site-ai-hero-line" />
      <div className="relative mx-6 h-full min-[1286px]:mx-auto min-[1286px]:max-w-[1238px]">
        <div className="absolute inset-y-0 left-0 w-px bg-site-ai-hero-line" />
        <div className="absolute inset-y-0 right-0 w-px bg-site-ai-hero-line" />
        <div className="absolute inset-x-0 top-0 bottom-[75px]">
          <span className={cn(BRACKET, '-top-[7px] -left-[7px] border-r border-b')} />
          <span className={cn(BRACKET, '-top-[7px] -right-[7px] border-b border-l')} />
          <span className={cn(BRACKET, '-bottom-[7px] -left-[7px] border-t border-r')} />
          <span className={cn(BRACKET, '-right-[7px] -bottom-[7px] border-t border-l')} />
        </div>
      </div>
    </div>
  );
}
