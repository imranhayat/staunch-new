/** Pointed lotus used on the network hub node. */
export function LotusMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} fill="none" viewBox="0 0 62 46">
      <g stroke="currentColor" strokeLinejoin="round" strokeWidth="3">
        <path d="M31 2 41 24 31 43 21 24Z" />
        <path d="M21 14C13 16 9 24 9 34c0 4 6 8 14 9M41 14c8 2 12 10 12 20 0 4-6 8-14 9" />
        <path d="M2 24c0 8 4 14 12 19M60 24c0 8-4 14-12 19" />
        <path d="M18 43h26" />
      </g>
    </svg>
  );
}
