# Motion library

Named animations ported from the design-studio repo, built on `motion/react`, plus CSS-driven items (entrance, letters-in, border-light, drift, sheen, path-light, blur-sweep, hover-slide, icon-pop, rotating-word) whose styles live in `app/shared/styles/motion-fx*.css` and `motion-entrance.css`. Import from `@/shared/motion`.

**How to use:** tell the assistant "add `<name>` to `<section>`" using a name from the table below. Every name is a key of `MOTION_CATALOG` in [catalog.ts](./catalog.ts), and each one has a live demo on `/design-system` ("Motion: ..." sections).

Rules every item follows:

- Reduced motion shows the static end state (no loops, no scroll linking, no autoplay).
- Loops, autoplay and WebGL pause when off-screen or when the tab is hidden.
- Colours come from props, `currentColor` or site tokens. No raw hex.
- SSR-safe, no `next/*`, typed props with a `className` escape hatch.
- Nothing is mounted globally. `smooth-scroll` and `dual-cursor` are opt-in at the layout root.

## Buttons

| Name          | Exports      | What it does                                                                                                                   |
| ------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `roll-button` | `RollButton` | Site button whose icon swaps diagonally while the label rolls, on hover or focus.                                              |
| `cta-button`  | `CtaButton`  | Site button as a link or a button; the label roll (0.4s) and the hover gradient come from the base Button. Never changes size. |
| `icon-pop`    | `IconPop`    | Round icon link that lifts and fills white on hover; the glyph turns violet, pops and tilts.                                   |

## Text

| Name               | Exports                   | What it does                                                                                                                                   |
| ------------------ | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `roll-letters`     | `RollLetters`, `RollLink` | Per-letter roll-up text on hover; RollLink wraps it as a nav anchor.                                                                           |
| `scroll-fill-text` | `ScrollFillText`          | Words fill from a rest colour to an active colour as the heading scrolls through the viewport; optional second tone (`softFrom`, `softColor`). |
| `blur-in-words`    | `BlurInWords`             | Words spring in from a blur with a stagger when the heading enters the viewport.                                                               |
| `letters-in`       | `LettersIn`               | Heading entrance: each letter rolls up out of a word mask with a stagger, from the first paint.                                                |
| `rotating-word`    | `RotatingWord`            | Cycles through words with the button text roll; slot widths ease so the word keeps its spacing.                                                |

## Reveal and disclosure

| Name               | Exports                                   | What it does                                                                                                                                             |
| ------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `appear`           | `Appear`                                  | Entrance wrapper with presets 'fade', 'slide-left', 'slide-right', 'lift', 'rise', 'scale' on mount or in view.                                          |
| `height-collapse`  | `HeightCollapse`, `PlusMinusIcon`         | Animated height 0 to auto panel for accordions and disclosures, plus a plus/minus icon.                                                                  |
| `burger-morph`     | `BurgerMorph`                             | Three-bar hamburger that morphs into an X.                                                                                                               |
| `menu-drop`        | `MenuDrop`                                | Mobile menu panel that drops in with staggered items, scrim, Escape, scroll lock and focus handling.                                                     |
| `entrance`         | `Entrance`                                | First-paint hero entrances: 'rise', 'drop', 'fade' (opacity only) and 'settle' (zoom-out fade for background media).                                     |
| `blur-sweep`       | `BlurSweep`                               | Blur layer that wipes down over a card on hover or focus, with a soft mask edge.                                                                         |
| `hover-slide`      | `HoverSlide`                              | Content that slides in from above or below and fades in while its group is hovered or focused.                                                           |
| `grow-in`          | `GrowIn`                                  | Decorative layer that grows and fades in when scrolled into view (glow, colour wash).                                                                    |
| `count-up`         | `CountUp`                                 | Number that counts up from 0 to its value when it scrolls into view, optionally repeating every N seconds; final value without motion.                   |
| `lightbox`         | `Lightbox`                                | Full-screen media viewer in a portal: Escape, backdrop or close button closes; scroll lock, Tab trap, focus return.                                      |
| `hover-zoom`       | `HoverZoom`                               | Wrapper that zooms its image about 8.7% over 0.8s on hover or focus, clipped to the wrapper corners.                                                     |
| `panel-accordion`  | `PanelAccordion`                          | Pinned accordion of tall panels: one open, the rest narrow strips with a vertical label and blurred picture; scroll steps through them, click opens one. |
| `mobile-accordion` | `MobileAccordion`, `MobileAccordionMedia` | Phone list of titles with dividers; tap opens a title's picture and copy, first starts open, scrolling never changes it.                                 |
| `tech-tile`        | `TechTile`                                | Frosted square tile with a coloured glow that rises in with the scroll; hover lifts it and tilts the icon.                                               |

## Loops

| Name                 | Exports            | What it does                                                                                                                                     |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `marquee`            | `Marquee`          | Infinite horizontal ticker with edge fade, reverse and pause on hover.                                                                           |
| `circle-ticker`      | `CircleTicker`     | Large slowly rotating wheel of image tiles.                                                                                                      |
| `border-light`       | `BorderLight`      | Container with a light that keeps running around its border, one lap every 5 seconds.                                                            |
| `drift`              | `Drift`            | Slow zoom-and-pan on a background image, alternating every 18 seconds.                                                                           |
| `sheen`              | `Sheen`            | Soft light that passes over the layer beneath it every 7 seconds.                                                                                |
| `path-light`         | `PathLight`        | Comet of light travelling along an SVG path (tail, glow, head), staggered per line.                                                              |
| `slot-cycle`         | `SlotCycle`        | Items step through fixed slots with their own size and opacity; the top one wraps to the bottom.                                                 |
| `orbit-ring`         | `OrbitRing`        | Items orbit an ellipse; settled, items with a spot fly there and float while the rest drift out and fade. Pauses off screen.                     |
| `drag-marquee`       | `useDragMarquee`   | Hook: seamless auto-drifting track you can drag, swipe or nudge with arrows; pauses on hover and focus.                                          |
| `use-replay-counter` | `useReplayCounter` | Hook: play counter that ticks when its element is first on screen and every N seconds after; use it as a key to restart charts with a count-up.  |
| `connected-cards`    | `ConnectedCards`   | Numbered cards joined by a dashed line: slide in, light sweep every 7s, pulsing badge, a dot travelling each connector, lime glow at mid screen. |

## Media

| Name                    | Exports               | What it does                                                                                                |
| ----------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `scale-slideshow`       | `ScaleSlideshow`      | Auto-advancing slideshow where slides scale 0.5 to 1; works inline in a headline or as a hero carousel.     |
| `fan-carousel`          | `FanCarousel`         | Five cards fanned out; hovering one lifts it and reflows the rest.                                          |
| `float-tile`            | `FloatTile`           | Tile that springs from 0.9 to 1 in view and lifts on hover.                                                 |
| `use-autoplay-interval` | `useAutoplayInterval` | Hook: interval that waits for load, pauses off-screen and on hidden tabs, never runs under reduced motion.  |
| `use-media-query`       | `useMediaQuery`       | Hook: true while a media query matches; false on the server and first paint.                                |
| `screen-cycle`          | `ScreenCycle`         | Device mockup whose screen changes by itself: next picture slides up and fades in over the previous one.    |
| `video-loop`            | `VideoLoop`           | Muted looping background video that plays only on screen; poster under reduced motion.                      |
| `tick-dial`             | `TickDial`            | Decorative arc of thin ticks with one long highlight tick that glides to a fractional position on a spring. |

## Scroll

| Name                 | Exports                            | What it does                                                                                                                                                                       |
| -------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `horizontal-scroll`  | `HorizontalScroll`                 | Pinned section where vertical scroll drives a horizontal track.                                                                                                                    |
| `scroll-stage-3d`    | `ScrollStage3D`                    | Sticky stage that scales and tilts in 3D with scroll, with drifting glow blobs.                                                                                                    |
| `smooth-scroll`      | `SmoothScroll`, `useLenis`         | Lenis smooth scrolling provider with eased hash links. Opt-in: mount once at the layout root.                                                                                      |
| `recede-stack`       | `RecedeStack`                      | Sticky stack where the card underneath leaves as the next one slides over it: `recede` shrinks, rises and darkens it, `tilt` shrinks, tilts and fades it.                          |
| `scroll-reveal`      | `ScrollReveal`                     | Scroll-linked entrance: opacity and a 44px rise (or 70px slide from the right) follow how far the element has entered the viewport.                                                |
| `scroll-rows`        | `ScrollRows`                       | Pinned list whose numbered rows fill word by word in turn while the matching picture crossfades. Stacks below 900px.                                                               |
| `scroll-pill-stage`  | `ScrollPillStage`                  | Pinned stage: cards rise from the bottom, grow and straighten into two columns around a device; one by one on phones.                                                              |
| `scroll-folder-drop` | `ScrollFolderDrop`                 | Pinned stage: badges curve one by one into a glass folder, turning and shrinking behind its front panel; the camera follows down to the title.                                     |
| `card-deal`          | `CardDeal`                         | Scroll-driven stage (not pinned): cards leave a stack, fan out into a row, turn over one by one, then the header fades up; a grid that turns cards as they enter view below 900px. |
| `pinned-story`       | `PinnedStory`, `useStickyProgress` | Pinned stage: each step wipes its picture up with a 1.18 to 1 zoom, the copy swaps with a 24px lift, progress bar. Stacks below 900px.                                             |

## Pointer

| Name                | Exports           | What it does                                                                                                      |
| ------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| `dual-cursor`       | `DualCursor`      | Desktop dot plus trailing ring cursor with magnetic pull on interactive elements.                                 |
| `use-card-carousel` | `useCardCarousel` | Hook: paged card carousel with an eased glide per card, drag or swipe with flick-to-nearest and arrow-key paging. |

## WebGL

| Name            | Exports                        | What it does                                                               |
| --------------- | ------------------------------ | -------------------------------------------------------------------------- |
| `gradient-lava` | `GradientLava`, `LavaBackdrop` | WebGL animated gradient canvas and an off-screen-pausing backdrop wrapper. |
| `logo-glass`    | `LogoGlass`                    | Liquid-glass WebGL render of a logo mask with a static fallback image.     |

## Notes

- `smooth-scroll` uses Lenis. When mounted it takes over from the CSS `scroll-behavior: smooth` in `app.css` (`lenis.css` sets `html.lenis` to `auto`), so mount it or rely on the CSS, not both.
- The design-studio hero background (Unicorn Studio, a vendored third-party script loading a remote project) was deliberately not ported. `gradient-lava` is the native replacement.
- Shared easings and springs live in [constants.ts](./constants.ts).
- To add a new animation: build it in its group folder, export it from the group `index.ts`, add an entry in `catalog/<group>.ts`, a demo `Example` titled with the catalog name, and a row here.
