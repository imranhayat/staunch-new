import { useMemo, useState } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import { type OrbitItem, OrbitRing } from '@/shared/motion/loop';
import { Button } from '@/shared/ui/button';

const COUNT = 24;
const TILE = { height: 120, width: 84 } as const;
const BOX = { height: 560, width: 900 } as const;
const SPOTS = [
  { x: 110, y: 40 },
  { x: 700, y: 60 },
  { x: 760, y: 360 },
  { x: 80, y: 380 },
] as const;

function Tile({ label }: { label: string }) {
  return (
    <div className="grid size-full place-items-center rounded-md bg-primary font-label text-body-sm text-white shadow-float [transform:rotateY(var(--tilt))]">
      {label}
    </div>
  );
}

function OrbitRingDemo() {
  const [settled, setSettled] = useState(false);
  const items = useMemo<OrbitItem[]>(
    () =>
      Array.from({ length: COUNT }, (_, slot) => {
        const hero = slot % (COUNT / SPOTS.length) === 0;

        return {
          id: `tile-${slot}`,
          node: <Tile label={String(slot + 1)} />,
          spot: hero ? SPOTS[slot / (COUNT / SPOTS.length)] : undefined,
        };
      }),
    [],
  );

  return (
    <Example
      description="Props: items (id, node, slot, spot), itemSize, box, settled, raisedId, onFrame, onSettledChange, className, children (drawn inside the scaled box). Items orbit an ellipse; with settled on, those with a spot fly there and float while the rest drift out. Item nodes read --tilt. Pauses off screen."
      title="orbit-ring"
    >
      <div className="flex w-full flex-col items-center gap-4">
        <Button onClick={() => setSettled((value) => !value)} variant="outline">
          {settled ? 'Back to the ring' : 'Settle the tiles'}
        </Button>
        <OrbitRing
          box={BOX}
          className="rounded-lg bg-bg-muted"
          itemSize={TILE}
          items={items}
          settled={settled}
        />
      </div>
    </Example>
  );
}

export function MotionLoopOrbit() {
  return <OrbitRingDemo />;
}
