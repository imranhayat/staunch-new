export const groupClass = [
  'inline-flex',
  '[&_[data-slot=avatar]]:[box-shadow:0_0_0_var(--space-2)_var(--bg-surface)]',
  '[&_[data-slot=avatar]+[data-slot=avatar]]:ms-[calc(var(--_s)/-5)]',
].join(' ');
