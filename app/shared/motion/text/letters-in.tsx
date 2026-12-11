import type { CSSProperties, ElementType } from 'react';

export type LettersInProps = {
  /** The text. Words stay on their own mask; screen readers get the plain string. */
  text: string;
  /** Element wrapping the visible letters. */
  as?: ElementType;
  className?: string;
};

/**
 * Heading entrance: every letter rolls up out of a mask, word by word, with a small stagger
 * (catalog name: letters-in). Pure CSS so it starts with the first paint; static under reduced motion.
 */
export function LettersIn({ as: Component = 'span', className, text }: LettersInProps) {
  let index = 0;

  return (
    <>
      <span className="sr-only">{text}</span>
      <Component aria-hidden className={className}>
        {text.split(' ').map((word, wordIndex) => (
          <span key={wordIndex}>
            {wordIndex > 0 ? ' ' : null}
            <span className="fx-hero-word">
              {[...word].map((char) => (
                <span
                  className="fx-hero-char"
                  key={index}
                  style={{ '--i': index++ } as CSSProperties}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </Component>
    </>
  );
}
