import type { LinkTone } from './types';

export const baseClass = [
  'cursor-pointer rounded-xs p-0 underline decoration-1 underline-offset-2 outline-none',
  'hover:text-fg-default active:text-fg-default focus-visible:shadow-focus',
  'data-[force=hover]:text-fg-default data-[force=active]:text-fg-default data-[force=focus]:shadow-focus',
  'aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:text-fg-muted',
].join(' ');

export const toneClass: Record<LinkTone, string> = {
  primary: 'text-fg-primary',
  inherit:
    'text-inherit hover:text-inherit hover:decoration-2 active:text-inherit active:opacity-70 data-[force=hover]:text-inherit data-[force=hover]:decoration-2 data-[force=active]:text-inherit data-[force=active]:opacity-70',
};
