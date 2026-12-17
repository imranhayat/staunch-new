# Plan: site motion library

## Approach

Port each animation from `design-studio` into `app/shared/motion/<group>/`, one component per file, generalised: no Next.js APIs (`next/image`, `next/link`), no hard-coded copy, colours or assets, props typed, a `className` escape hatch, reduced-motion and off-screen handling built in. A catalog maps each name to its component and a one-line description; `/design-system` renders them all.

## Groups and names

| Group   | Names                                                                                               |
| ------- | --------------------------------------------------------------------------------------------------- |
| button  | `roll-button`                                                                                       |
| text    | `roll-letters`, `scroll-fill-text`, `blur-in-words`                                                 |
| reveal  | `appear`, `height-collapse`, `burger-morph`, `menu-drop`                                            |
| loop    | `marquee`, `circle-ticker`                                                                          |
| media   | `scale-slideshow`, `fan-carousel`, `float-tile`                                                     |
| scroll  | `recede-stack` (looks `recede` and `tilt`), `horizontal-scroll`, `scroll-stage-3d`, `smooth-scroll` |
| pointer | `dual-cursor`                                                                                       |
| gl      | `gradient-lava`, `logo-glass`                                                                       |

## Release gates

| Gate                                                   | Status  |
| ------------------------------------------------------ | ------- |
| typecheck, eslint, prettier, build                     | pending |
| Playwright (existing suite plus a motion-library spec) | pending |
| Reduced motion shows static end states                 | pending |
| Each catalog item demoed on /design-system             | pending |

## Delivery log

(append dated entries)

## Delivery log

- 2026-12-11: Ported 21 catalog items (button, text, reveal, loop, media, scroll, pointer, gl) into `app/shared/motion/` with `MOTION_CATALOG`, README name table, seven `/design-system` "Motion: ..." demo sections and `e2e/specs/design-system/motion-library.spec.ts`.
- Gates: typecheck, eslint, prettier, `npm run build` clean; Playwright 20 passed (landing overflow checks passed on re-run, one parallel-run flake at 390/768); no file over 300 lines.
- Not ported: Unicorn Studio hero background (vendored third-party runtime). `gradient-lava` replaces it.
- Opt-in only: `smooth-scroll` and `dual-cursor` are not mounted anywhere; no landing section was changed.
- 2026-12-11: Applied `stack-cards` (now the `tilt` look of `recede-stack`) to the industry case study cards (`CaseStudyStack`; Healthtech, Proptech, Edtech). `IndustryShell` clips with `overflow-clip` so `position: sticky` works. Patch/minor dependency updates applied (`npm audit fix` cleared the `cross-spawn` advisory); majors (eslint 10, typescript 7, @types/node 26, npm 12) left for later.
- 2026-12-11: Applied `roll-button` to the home page text buttons: hero CTAs, navbar and mobile-menu "Book a call", case study CTAs, industry CTAs, CTA banner, footer form submit and success reset. Variants, sizes and radius unchanged (`pill={false}`). Testimonials now include the old-site headshots; carousel stops at the last card.
- 2026-12-11: Applied `height-collapse` to the home page FAQ (site-faq accordion variant): HeightCollapse panel and PlusMinusIcon chip. `PlusMinusIcon` gained a `thickness` prop.

- 2026-12-11 Figma sync: Featured in is now 3 cards (Forbes, Yahoo Finance with new photo, Payoneer; 852px section). Hover shows blur, quote and arrow only; rest logos fade out on hover; 500ms ease-in-out fade with a delayed quote rise. Healthtech case studies: Karpa Health replaces SonarRx in slot 2 (Figma order Bliv, Karpa, Safer Health). Removed unused stage, theater and Bliv team photos.

- 2026-12-11 Responsive pass (390/768/1024): mobile menu now uses burger-morph and menu-drop (navbar owns the state, panel drops below the bar, closes on Escape, scrim, link click or growth past 1024px). Healthtech photo cards scale with their width (cqw), safeguards art cropped so its baked-in captions never show, network and proptech art fill the card below lg. Edtech and Proptech card grids use minmax(0,1fr) so a wide diagram can't push the column past the viewport. Dark-tone case cards get a border on the white button; the vertical text fade now runs up to lg.
- 2026-12-11 Designer port (reopened scope, see spec.md): the designers' post-`bed09e4` site changes (everything except the logo wall) are rebuilt as catalog items instead of one-off CSS. New items: `cta-button`, `icon-pop`, `letters-in`, `rotating-word`, `entrance`, `blur-sweep`, `hover-slide`, `grow-in`, `lightbox`, `border-light`, `drift`, `sheen`, `path-light`, `slot-cycle`, `drag-marquee`, `video-loop`, `recede-stack`; `appear` gained the `lift` preset. CSS-driven items keep their styles in `app/shared/styles/motion-fx*.css` and `motion-entrance.css`. Applied to the hero and navbar, all CTAs, Featured hover, industry glow, card reveals, case-study recede stack and wash, safeguard pills, Proptech diagram light, testimonials marquee with lightbox, CTA banner, footer (video, rotating word, border light, social pop) and the team border. The old landing `useMarquee`, `useCarouselAutoplay` and `CaseStudyStack` were removed. New token `--color-site-recede-dim`.
- Gates (designer port): typecheck, eslint, prettier, build clean; Playwright 17 passed (adds testimonial arrows and lightbox); no file over 300 lines.
- 2026-12-11: Added the dark "Why Staunch?" stats section (four figures that count up with the new `count-up` item, position dashes, `appear` lift stagger) after the logo wall, from the Figma "Stats — Insight Cards" layout restyled dark to the supplied screenshot (figure 100K+ users per the screenshot; Figma shows 10M+).
