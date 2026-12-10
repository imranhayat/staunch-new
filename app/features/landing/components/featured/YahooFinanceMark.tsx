import { cn } from '@/shared/lib/utils';

/** Text stand-in for the Yahoo Finance wordmark; scales with its box via container query units. */
export function YahooFinanceMark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        '@container absolute flex aspect-[288/42] items-baseline gap-[1.5%] font-site-heading text-fg-inverse/87',
        className,
      )}
    >
      <span className="text-[16.5cqw] leading-none font-black tracking-tight italic">yahoo!</span>
      <span className="text-[13cqw] leading-none font-light tracking-tight">finance</span>
    </div>
  );
}
