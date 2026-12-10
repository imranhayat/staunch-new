export const scrollbarClass = [
  '[scrollbar-width:thin] [scrollbar-color:var(--border-strong)_transparent]',
  '[&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar]:h-1',
  '[&::-webkit-scrollbar-track]:bg-transparent',
  '[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(color:--border-strong)',
].join(' ');

export const scrollbarHiddenClass = [
  '[scrollbar-width:none]',
  '[&::-webkit-scrollbar]:hidden',
].join(' ');
