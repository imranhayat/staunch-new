import type { ReactNode } from 'react';

interface SubpageHeaderProps {
  children?: ReactNode;
  /** The page's single H1. */
  title: string;
}

/** Dark title band for inner pages. The navbar floats over its top edge, so the padding clears it. */
export function SubpageHeader({ children, title }: SubpageHeaderProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="bg-site-bg-dark px-6 pt-[152px] pb-12 text-fg-inverse lg:pb-[72px]"
    >
      <div className="mx-auto flex max-w-[952px] flex-col items-center gap-4 text-center">
        <h1
          className="font-site-heading text-site-hero-sm font-medium md:text-site-display"
          id="page-title"
        >
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
