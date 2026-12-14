/** Pastel wash: peach bottom-left, sage bottom-right, a white veil on top, blurred blue and lilac blobs. */
export function CapabilitiesBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -bottom-[781px] -left-[70%] h-[1464px] w-[140%] bg-(image:--gradient-site-ai-caps-orange) opacity-70" />
      <div className="absolute -bottom-[781px] left-[30%] h-[1562px] w-[150%] bg-(image:--gradient-site-ai-caps-sage)" />
      <div className="absolute inset-0 bg-(image:--gradient-site-ai-caps-veil)" />
      <div className="absolute -top-[120px] -left-[13.9%] h-[520px] w-[max(52.8%,420px)] rounded-[314px] bg-site-ai-caps-wash-blue blur-site-ai-caps-wash" />
      <div className="absolute -bottom-[101px] left-[67.5%] h-[560px] w-[max(52.8%,420px)] rounded-[326px] bg-site-ai-caps-wash-lilac blur-site-ai-caps-wash" />
    </div>
  );
}
