import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Avatar } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import {
  DetailActions,
  DetailFoot,
  DetailHead,
  detailIconButtonClass,
  DetailPanel,
  DetailSection,
  DetailStat,
  DetailStats,
  DetailTitle,
} from '@/shared/ui/detail-panel';
import { EllipsisIcon, PencilIcon, XIcon } from '@/shared/ui/icons';

/** Stands in for the DS `.app` shell: the canvas gradient behind the panel (static), a clipped box and a fixed page height. */
function Canvas({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative isolate block overflow-clip [--_vh:--spacing(160)] [background-image:linear-gradient(120deg,var(--canvas-1),var(--canvas-2),var(--canvas-3),var(--canvas-4),var(--canvas-1))] [background-size:300%_300%]"
      data-detail="open"
    >
      {children}
    </div>
  );
}

/**
 * The pixel-checked specimens use plain stand-ins for the avatar and the buttons: Avatar and Button
 * follow the design file (spec 002), not the DS bundle the harness compares against, so stand-ins keep
 * the diff about the panel. The real components are in the last example.
 */
function Control({ className }: { className: string }) {
  return <span className={`block flex-none rounded-sm bg-bg-muted ${className}`} />;
}

function AvatarStandIn() {
  return <span className="block size-control-lg flex-none rounded-full bg-bg-avatar" />;
}

function PanelBody({ foot }: { foot?: boolean }) {
  return foot ? (
    <>
      <DetailHead>
        <AvatarStandIn />
        <DetailTitle description="Epidural injection request" title="Derek Kim" />
        <Control className="size-8" />
      </DetailHead>
      <DetailSection title="Note">
        <p className="m-0 text-body-sm text-fg-secondary">
          Records are incomplete. Ask the clinic for the imaging report.
        </p>
      </DetailSection>
      <DetailFoot>
        <Control className="h-10 w-19" />
        <Control className="h-10 w-21" />
      </DetailFoot>
    </>
  ) : (
    <>
      <DetailHead>
        <AvatarStandIn />
        <DetailTitle description="12 providers" title="Gulf Coast Pain Care" />
        <Control className="size-8" />
      </DetailHead>
      <DetailActions>
        <Control className="h-10 w-31" />
        <Control className="size-8" />
      </DetailActions>
      <DetailStats>
        <DetailStat label="Providers" value="12" />
        <DetailStat label="Referrals" value="48" />
      </DetailStats>
      <DetailSection title="Owner">
        <p className="m-0 text-body-sm text-fg-secondary">Priya Raman · invite sent Nov 10</p>
      </DetailSection>
    </>
  );
}

export function DetailPanelSection() {
  return (
    <ComponentSection
      description="The detail canvas beside a list: header, stats, sections and an optional pinned foot. A presentational surface: the caller picks the record, moves focus in, closes it with the button it puts in DetailHead, and handles Escape."
      id="detail-panel"
      title="Detail panel"
    >
      <Example
        contentClassName="flex-col items-start"
        description="400 wide, white, radius 24, scrolls on its own. The panel is sized from the page height (--_vh, 100vh by default)."
        title="Default"
      >
        <DsCase id="DetailPanel-default">
          <Canvas>
            <DetailPanel aria-label="Directory details">
              <PanelBody />
            </DetailPanel>
          </Canvas>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="DetailFoot sticks to the bottom for decisions and forms."
        title="With foot"
      >
        <DsCase id="DetailPanel-foot">
          <Canvas>
            <DetailPanel aria-label="Review request">
              <PanelBody foot />
            </DetailPanel>
          </Canvas>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="With the real Avatar and Button. Icon-only buttons take detailIconButtonClass so they stay 32 high (the DS only grows text buttons inside the panel). Closed panels fade, slide 24px right and are inert."
        title="Real components"
      >
        <Canvas>
          <DetailPanel aria-label="Directory details">
            <DetailHead>
              <Avatar size="48" tone="neutral">
                GP
              </Avatar>
              <DetailTitle description="12 providers" title="Gulf Coast Pain Care" />
              <Button
                aria-label="Close details"
                className={detailIconButtonClass}
                size="icon-sm"
                variant="ghost"
              >
                <XIcon />
              </Button>
            </DetailHead>
            <DetailActions>
              <Button leftIcon={<PencilIcon />} size="sm" variant="primary">
                Edit directory
              </Button>
              <Button
                aria-label="More actions"
                className={detailIconButtonClass}
                size="icon-sm"
                variant="secondary"
              >
                <EllipsisIcon />
              </Button>
            </DetailActions>
            <DetailFoot>
              <Button size="sm" variant="secondary">
                Cancel
              </Button>
              <Button size="sm" variant="primary">
                Save
              </Button>
            </DetailFoot>
          </DetailPanel>
        </Canvas>
      </Example>
    </ComponentSection>
  );
}
