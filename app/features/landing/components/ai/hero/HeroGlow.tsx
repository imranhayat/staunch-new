/** A soft brand-coloured pool of light behind the robot: centred under the copy on phones, right of centre on desktop. */
export function HeroGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-83 left-1/2 -z-10 size-175 -translate-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-primary)_38%,transparent),color-mix(in_srgb,var(--color-primary)_12%,transparent)_55%,transparent)] lg:top-1/2 lg:left-3/4 lg:size-225"
    />
  );
}
