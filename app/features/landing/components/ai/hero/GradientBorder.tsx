/** One-pixel border that is violet at the top left, ember at the bottom right and clear in between. */
export function GradientBorder() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-sm bg-[linear-gradient(135deg,var(--color-site-brand-lighter)_0%,transparent_38%,transparent_62%,var(--color-site-ai-ember)_100%)] [-webkit-mask-composite:xor] [mask-composite:exclude] [mask-image:linear-gradient(black,black),linear-gradient(black,black)] [mask-clip:content-box,border-box] p-px"
    />
  );
}
