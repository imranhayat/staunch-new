export const listClass = [
  'flex max-h-0 -translate-y-1 flex-col gap-1 overflow-hidden opacity-0',
  'transition-[max-height,opacity,transform,margin] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none',
  '-mt-3',
  'group-has-[input:focus]/password:mt-0 group-has-[input:focus]/password:max-h-40 group-has-[input:focus]/password:translate-y-0 group-has-[input:focus]/password:opacity-100',
  'group-has-[input:not(:placeholder-shown)]/password:mt-0 group-has-[input:not(:placeholder-shown)]/password:max-h-40 group-has-[input:not(:placeholder-shown)]/password:translate-y-0 group-has-[input:not(:placeholder-shown)]/password:opacity-100',
  'data-open:mt-0 data-open:max-h-40 data-open:translate-y-0 data-open:opacity-100',
].join(' ');

export const itemClass = 'flex items-center gap-1.5 text-body-sm';

export const rowStateClass = {
  met: 'text-fg-rule-met',
  unmet: 'text-fg-tertiary',
} as const;

export const stateLabel = {
  met: 'Requirement met',
  unmet: 'Requirement not met yet',
} as const;
