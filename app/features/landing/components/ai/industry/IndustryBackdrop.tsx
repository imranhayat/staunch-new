import { cn } from '@/shared/lib/utils';

import { AI_INDUSTRIES } from '../../../ai-industry-content';

/** Every photo ships a 960px copy next to the full one (`name-960.webp`) for phones. */
function smallVariant(src: string) {
  return src.replace(/\.webp$/, '-960.webp');
}

interface IndustryBackdropProps {
  activeId: string;
  /** Mounts every photo; before that only the first one is requested. */
  armed: boolean;
}

/**
 * Full-bleed photo per industry. The new photo fades in on top while the previous one stays put
 * until the fade is done, so the picture never dips towards black.
 */
export function IndustryBackdrop({ activeId, armed }: IndustryBackdropProps) {
  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-40">
        {AI_INDUSTRIES.map(({ id, photo }, position) =>
          position === 0 || armed ? (
            <img
              alt=""
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-[600ms] ease-out motion-reduce:transition-none',
                photo.className,
                id === activeId
                  ? 'z-10 opacity-[0.93]'
                  : 'z-0 opacity-0 delay-[600ms] motion-reduce:delay-0',
              )}
              height={photo.height}
              key={id}
              loading="lazy"
              sizes="100vw"
              src={photo.src}
              srcSet={`${smallVariant(photo.src)} 960w, ${photo.src} ${photo.width}w`}
              width={photo.width}
            />
          ) : null,
        )}
      </div>
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-30 size-full object-cover opacity-[0.07] md:inset-auto md:top-[-8px] md:left-[-15px] md:h-[878px] md:w-[1541px] md:max-w-none"
        height={750}
        loading="lazy"
        src="/images/ai/industry-photo-overlay.webp"
        width={1125}
      />
      <span aria-hidden className="absolute inset-0 -z-20 bg-site-ai-industry-tint" />
      <span
        aria-hidden
        className="absolute inset-x-0 top-[105px] bottom-0 -z-10 bg-site-ai-industry-fade"
      />
    </>
  );
}
