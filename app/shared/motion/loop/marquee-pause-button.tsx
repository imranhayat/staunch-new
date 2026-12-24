import { PauseIcon } from '@phosphor-icons/react/Pause';
import { PlayIcon } from '@phosphor-icons/react/Play';

import { Button } from '@/shared/ui/button';

interface MarqueePauseButtonProps {
  className?: string;
  onToggle: () => void;
  paused: boolean;
}

/** Lets a visitor stop the moving strip (WCAG 2.2.2). A dark glass chip, readable on light and dark surfaces. */
export function MarqueePauseButton({ className, onToggle, paused }: MarqueePauseButtonProps) {
  return (
    <Button
      aria-label={paused ? 'Play scrolling content' : 'Pause scrolling content'}
      aria-pressed={paused}
      className={className}
      onClick={onToggle}
      size="icon-sm"
      variant="site-glass"
    >
      {paused ? (
        <PlayIcon aria-hidden size={14} weight="fill" />
      ) : (
        <PauseIcon aria-hidden size={14} weight="fill" />
      )}
    </Button>
  );
}
