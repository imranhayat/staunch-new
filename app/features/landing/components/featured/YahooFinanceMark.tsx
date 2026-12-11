import { cn } from '@/shared/lib/utils';

export function YahooFinanceMark({ className }: { className?: string }) {
  return (
    <img
      alt=""
      aria-hidden
      className={cn('absolute aspect-[288/42]', className)}
      height={42}
      loading="lazy"
      src="/logos/clients/yahoo-finance-white.svg"
      width={288}
    />
  );
}
