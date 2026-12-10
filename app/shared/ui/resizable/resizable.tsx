import * as ResizablePrimitive from 'react-resizable-panels';

import { cn } from '@/shared/lib/utils';

function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      className={cn('flex h-full w-full aria-[orientation=vertical]:flex-col', className)}
      data-slot="resizable-panel-group"
      {...props}
    />
  );
}

function ResizablePanel({ minSize = '20%', ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" minSize={minSize} {...props} />;
}

function ResizableHandle({
  withHandle,
  className,
  'aria-label': ariaLabel = 'Resize panels',
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean;
}) {
  return (
    <ResizablePrimitive.Separator
      aria-label={ariaLabel}
      className={cn(
        'relative flex w-px items-center justify-center bg-(color:--border-subtle) outline-hidden transition-[background-color,box-shadow] duration-fast ease-standard motion-reduce:transition-none hover:bg-(color:--border-strong)',
        'after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2',
        'focus-visible:bg-(color:--border-focus) focus-visible:shadow-focus',
        'aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full',
        'aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2',
        '[&[aria-orientation=horizontal]>div]:rotate-90',
        className,
      )}
      data-slot="resizable-handle"
      {...props}
    >
      {withHandle ? (
        <div
          aria-hidden
          className="z-10 flex h-6 w-1 shrink-0 rounded-sm bg-(color:--border-strong)"
        />
      ) : null}
    </ResizablePrimitive.Separator>
  );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
