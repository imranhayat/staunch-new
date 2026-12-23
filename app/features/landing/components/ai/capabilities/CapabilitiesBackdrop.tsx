/** Pastel wash: peach bottom-left, sage bottom-right, a white veil on top, blurred blue and lilac blobs. */
export function CapabilitiesBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -bottom-195 -left-[70%] h-366 w-[140%] bg-(image:--gradient-glow-warm) opacity-70 dark:hidden" />
      <div className="absolute -bottom-195 left-[30%] h-391 w-[150%] bg-(image:--gradient-glow-sage) dark:hidden" />
      <div className="absolute inset-0 bg-(image:--gradient-veil-white) dark:hidden" />
      <div className="absolute -top-30 -left-[13.9%] h-130 w-[max(52.8%,--spacing(105))] rounded-full bg-info-400-a32 blur-7xl dark:opacity-40" />
      <div className="absolute -bottom-25 left-[67.5%] h-140 w-[max(52.8%,--spacing(105))] rounded-full bg-primary-150-a50 blur-7xl dark:opacity-30" />
    </div>
  );
}
