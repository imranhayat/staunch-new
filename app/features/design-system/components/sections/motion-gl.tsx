import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { GradientLava, type GradientLavaShape, LavaBackdrop, LogoGlass } from '@/shared/motion/gl';

const SHAPES: { shape: GradientLavaShape; label: string }[] = [
  { shape: 'edge', label: 'edge' },
  { shape: 'stripes', label: 'stripes' },
  { shape: 'checks', label: 'checks' },
];

export function MotionGlSection() {
  return (
    <ComponentSection
      id="motion-gl"
      title="Motion, WebGL"
      description="WebGL backgrounds. All pause off-screen and in hidden tabs, freeze under reduced motion, and fall back to a static render when WebGL is unavailable. Colours are CSS strings (site tokens work)."
    >
      <div data-site="staunch" className="space-y-8">
        <Example
          title="gradient-lava"
          description="Canvas with shape edge, stripes or checks. Props: color1..3, scale, rotation, proportion, softness, distortion, swirl, shape, speed, seed."
        >
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
            {SHAPES.map(({ shape, label }) => (
              <div className="flex flex-col gap-2" key={shape}>
                <span className="text-body-sm text-fg-secondary">shape: {label}</span>
                <div className="h-48 overflow-hidden rounded-lg bg-site-bg-dark">
                  <GradientLava
                    color1="var(--color-site-brand)"
                    color2="var(--color-site-brand-lighter)"
                    color3="var(--color-site-bg-dark)"
                    distortion={7}
                    proportion={70}
                    rotation={114}
                    scale={0.52}
                    seed={7170}
                    shape={shape}
                    shapeSize={shape === 'edge' ? 12 : 40}
                    speed={0.25}
                    swirl={18}
                    swirlIterations={8}
                  />
                </div>
              </div>
            ))}
          </div>
        </Example>
        <Example
          title="lava-backdrop"
          description="Absolutely positioned footer-style backdrop with the source preset. Mounts just before it scrolls into view."
        >
          <div className="relative flex h-64 w-full items-end overflow-hidden rounded-lg bg-site-bg-dark p-8">
            <LavaBackdrop />
            <p className="relative z-10 font-site-heading text-2xl text-site-bg-light">
              Content sits above the backdrop
            </p>
          </div>
        </Example>
        <Example
          title="logo-glass"
          description="Liquid-glass render of a logo mask. Shows the static fallback while booting and under reduced motion."
        >
          <div className="flex w-full flex-wrap items-center gap-8 rounded-lg bg-site-bg-dark p-6">
            <LogoGlass alt="Staunch logo" className="size-64" />
            <LogoGlass className="size-40" colorB="var(--color-site-accent-teal)" seed={3} />
            <LogoGlass className="size-24" speed={0.8} />
          </div>
        </Example>
      </div>
    </ComponentSection>
  );
}
