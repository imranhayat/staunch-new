const RIBBONS = [
  { className: 'left-[72%] top-[-13.7%]', src: '/images/landing/stellar-ribbon-top.webp' },
  { className: 'left-[23.5%] top-[24.1%]', src: '/images/landing/stellar-ribbon-mid.webp' },
] as const;

export function CaseRibbons() {
  return (
    <div aria-hidden className="absolute inset-0 -z-30 hidden overflow-hidden md:block">
      {RIBBONS.map((ribbon) => (
        <img
          alt=""
          className={`absolute aspect-square w-[55.2%] max-w-none ${ribbon.className}`}
          height={728}
          key={ribbon.src}
          loading="lazy"
          src={ribbon.src}
          width={728}
        />
      ))}
    </div>
  );
}
