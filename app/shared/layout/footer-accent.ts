import { useMatches } from 'react-router';

/** A route sets `footerAccent` to fix the word in the footer headline instead of cycling through the industries. */
export type FooterAccentHandle = {
  footerAccent?: string;
};

export function useFooterAccent(): string | undefined {
  const match = useMatches().at(-1);

  return (match?.handle as FooterAccentHandle | undefined)?.footerAccent;
}
