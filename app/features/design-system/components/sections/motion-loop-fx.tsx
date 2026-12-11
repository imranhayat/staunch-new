import { Example } from '@/features/design-system/components/Showcase';
import { BorderLight, Drift, PathLight, Sheen } from '@/shared/motion/loop';

const PHOTO = '/images/landing/case-bliv-bg.webp';

const LINES = [
  'M151.5 60V164H57.5Q47.5 164 47.5 174V228',
  'M151.5 60V228',
  'M151.5 60V164H244.5Q254.5 164 254.5 174V228',
];

function BorderLightDemo() {
  return (
    <Example
      description="A light keeps running around the border, one lap every 5 seconds. The radius is inherited, so set it with className."
      title="border-light"
    >
      <BorderLight className="w-full max-w-sm rounded-2xl bg-site-bg-dark p-8 text-site-text-light">
        <p className="font-site-heading text-site-heading-md">Always moving</p>
        <p className="mt-2 text-body-sm">The border light never stops while this is on screen.</p>
      </BorderLight>
    </Example>
  );
}

function DriftDemo() {
  return (
    <Example
      description="Slow zoom and pan on a background image, alternating every 18 seconds. The wrapper takes the size of its parent."
      title="drift"
    >
      <div className="h-56 w-full overflow-hidden rounded-xl">
        <Drift className="size-full">
          <img alt="" className="size-full object-cover" src={PHOTO} />
        </Drift>
      </div>
    </Example>
  );
}

function SheenDemo() {
  return (
    <Example
      description="A soft light passes over the layer beneath it every 7 seconds. Decorative and click-through."
      title="sheen"
    >
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-site-brand">
        <Sheen className="absolute inset-0" />
      </div>
    </Example>
  );
}

function PathLightDemo() {
  return (
    <Example
      description="A comet of light travels along each SVG path. Render it after the static line, with a delay per line to stagger."
      title="path-light"
      contentClassName="justify-center bg-site-bg-dark p-8"
    >
      <svg aria-hidden className="h-64 w-auto" fill="none" viewBox="0 0 301 316">
        {LINES.map((d) => (
          <path className="fill-none stroke-fg-muted" d={d} key={d} />
        ))}
        {LINES.map((d, index) => (
          <PathLight d={d} delay={index * 0.8} key={d} />
        ))}
      </svg>
    </Example>
  );
}

export function MotionLoopFx() {
  return (
    <>
      <BorderLightDemo />
      <DriftDemo />
      <SheenDemo />
      <PathLightDemo />
    </>
  );
}
