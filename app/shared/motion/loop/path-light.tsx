export type PathLightProps = {
  /** SVG path data of the line the light travels along. */
  d: string;
  /** Seconds to wait before the first lap, to stagger several lines. */
  delay?: number;
};

const LAYERS = ['tail', 'glow', 'head'] as const;

/**
 * A comet of light travelling along an SVG path, repeating every 2.4 seconds (catalog name: path-light).
 * Render it inside an `<svg>`, after the static line. Three stacked dashes (faint tail, glow, bright head)
 * share one moving front. Hidden under reduced motion.
 */
export function PathLight({ d, delay = 0 }: PathLightProps) {
  return (
    <>
      {LAYERS.map((layer) => (
        <path
          className={`fx-flow fx-flow-${layer}`}
          d={d}
          key={layer}
          pathLength={1}
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </>
  );
}
