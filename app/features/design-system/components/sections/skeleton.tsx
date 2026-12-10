import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Skeleton } from '@/shared/ui/skeleton';
import { Spinner } from '@/shared/ui/spinner';

export function SkeletonSection() {
  return (
    <ComponentSection
      description="Loading indicators. Spinner sizes sm, md, lg and tones primary and default (none is fg-secondary). Skeleton shapes text (12 high), circle (40) and block (48); set the width yourself. Progress is in its own section."
      id="skeleton"
      title="Skeleton and spinner"
    >
      <Example title="Spinner">
        <DsCase id="Loading-spinner">
          <Spinner className="text-fg-secondary" />
        </DsCase>
        <DsCase id="Loading-spinner-sm">
          <Spinner className="text-fg-secondary" size="sm" />
        </DsCase>
        <DsCase id="Loading-spinner-lg">
          <Spinner className="text-fg-secondary" size="lg" />
        </DsCase>
        <DsCase id="Loading-spinner-primary">
          <Spinner tone="primary" />
        </DsCase>
        <DsCase id="Loading-spinner-lg-primary">
          <Spinner size="lg" tone="primary" />
        </DsCase>
        <DsCase id="Loading-spinner-default">
          <Spinner tone="default" />
        </DsCase>
        <DsCase id="Loading-spinner-inherit">
          <span className="text-fg-danger">
            <Spinner tone="inherit" />
          </span>
        </DsCase>
      </Example>

      <Example title="Skeleton" contentClassName="items-start">
        <DsCase id="Loading-skeleton-text">
          <div className="w-60">
            <Skeleton className="w-[60%]" shape="text" />
          </div>
        </DsCase>
        <DsCase id="Loading-skeleton-circle">
          <Skeleton shape="circle" />
        </DsCase>
        <DsCase id="Loading-skeleton-block">
          <div className="w-60">
            <Skeleton className="h-12" />
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
