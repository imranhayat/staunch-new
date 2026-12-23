export function HomebldrLogo() {
  return (
    <span className="flex items-end gap-1.5 text-neutral-2200 dark:text-white">
      <svg aria-hidden className="size-9 text-brand-homebldr" fill="none" viewBox="0 0 36 36">
        <path
          d="M4 16 18 4l14 12v16H4z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2.6"
        />
        <text
          className="font-display"
          fill="currentColor"
          fontSize="14"
          fontWeight="600"
          textAnchor="middle"
          x="18"
          y="27"
        >
          hb
        </text>
      </svg>
      <span className="font-display text-heading-md leading-6 font-medium tracking-[-0.01em]">
        Homebldr
      </span>
    </span>
  );
}
