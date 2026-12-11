import { useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { DualCursor } from '@/shared/motion/pointer';
import { Button } from '@/shared/ui/button';

export function MotionPointerSection() {
  const [on, setOn] = useState(false);

  return (
    <ComponentSection
      description="Pointer-driven effects. They need a mouse or trackpad and are off under reduced motion."
      id="motion-pointer"
      title="Motion library: pointer"
    >
      <Example
        description="Props: className, interactiveSelector, magnetic, ringSize, ringSizeHover, dotSize, dotSizeHover. Turn it on, then move over the buttons and the field. It is global while on."
        title="dual-cursor"
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button onClick={() => setOn((value) => !value)} size="sm" variant="secondary">
            {on ? 'Turn dual cursor off' : 'Turn dual cursor on'}
          </Button>
          <Button size="sm" variant="tonal">
            Hover me
          </Button>
          <a className="text-body-sm underline" href="#motion-pointer">
            A link
          </a>
          <input
            aria-label="Text field (native cursor stays)"
            className="h-9 rounded-md border border-subtle px-3 text-body-sm"
            placeholder="Text field keeps the native caret"
          />
        </div>
        {on ? <DualCursor /> : null}
      </Example>
    </ComponentSection>
  );
}
