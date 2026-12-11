# Motion library

Named animations ported from the design-studio repo, built on `motion/react` (no CSS keyframes). Import from `@/shared/motion`.

**How to use:** tell the assistant "add `<name>` to `<section>`" using a name from the table below. Every name is a key of `MOTION_CATALOG` in [catalog.ts](./catalog.ts), and each one has a live demo on `/design-system` ("Motion: ..." sections).

Rules every item follows:

- Reduced motion shows the static end state (no loops, no scroll linking, no autoplay).
- Loops, autoplay and WebGL pause when off-screen or when the tab is hidden.
- Colours come from props, `currentColor` or site tokens. No raw hex.
- SSR-safe, no `next/*`, typed props with a `className` escape hatch.
- Nothing is mounted globally. `smooth-scroll` and `dual-cursor` are opt-in at the layout root.

## Buttons

| Name          | Exports      | What it does                                                                                    |
| ------------- | ------------ | ----------------------------------------------------------------------------------------------- |
| `roll-button` | `RollButton` | Pill button: the label rolls up and the icon swaps diagonally on hover or focus. Site variants. |

## Text

| Name               | Exports                   | What it does                                                                                   |
| ------------------ | ------------------------- | ---------------------------------------------------------------------------------------------- |
| `roll-letters`     | `RollLetters`, `RollLink` | Per-letter roll-up text on hover; RollLink wraps it as a nav anchor.                           |
| `scroll-fill-text` | `ScrollFillText`          | Words fill from a rest colour to an active colour as the heading scrolls through the viewport. |
| `blur-in-words`    | `BlurInWords`             | Words spring in from a blur with a stagger when the heading enters the viewport.               |

## Reveal and disclosure

| Name              | Exports                           | What it does                                                                                            |
| ----------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `appear`          | `Appear`                          | Entrance wrapper with presets 'fade', 'slide-left', 'slide-right', 'rise', 'scale' on mount or in view. |
| `height-collapse` | `HeightCollapse`, `PlusMinusIcon` | Animated height 0 to auto panel for accordions and disclosures, plus a plus/minus icon.                 |
| `burger-morph`    | `BurgerMorph`                     | Three-bar hamburger that morphs into an X.                                                              |
| `menu-drop`       | `MenuDrop`                        | Mobile menu panel that drops in with staggered items, scrim, Escape, scroll lock and focus handling.    |

## Loops

| Name            | Exports        | What it does                                                           |
| --------------- | -------------- | ---------------------------------------------------------------------- |
| `marquee`       | `Marquee`      | Infinite horizontal ticker with edge fade, reverse and pause on hover. |
| `circle-ticker` | `CircleTicker` | Large slowly rotating wheel of image tiles.                            |

## Media

| Name                    | Exports               | What it does                                                                                               |
| ----------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `scale-slideshow`       | `ScaleSlideshow`      | Auto-advancing slideshow where slides scale 0.5 to 1; works inline in a headline or as a hero carousel.    |
| `fan-carousel`          | `FanCarousel`         | Five cards fanned out; hovering one lifts it and reflows the rest.                                         |
| `float-tile`            | `FloatTile`           | Tile that springs from 0.9 to 1 in view and lifts on hover.                                                |
| `use-autoplay-interval` | `useAutoplayInterval` | Hook: interval that waits for load, pauses off-screen and on hidden tabs, never runs under reduced motion. |

## Scroll

| Name                | Exports                    | What it does                                                                                       |
| ------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| `stack-cards`       | `StackCards`, `StackCard`  | Sticky stacked cards; the covered card scales down, rotates and fades as the next one slides over. |
| `horizontal-scroll` | `HorizontalScroll`         | Pinned section where vertical scroll drives a horizontal track.                                    |
| `scroll-stage-3d`   | `ScrollStage3D`            | Sticky stage that scales and tilts in 3D with scroll, with drifting glow blobs.                    |
| `smooth-scroll`     | `SmoothScroll`, `useLenis` | Lenis smooth scrolling provider with eased hash links. Opt-in: mount once at the layout root.      |

## Pointer

| Name          | Exports      | What it does                                                                      |
| ------------- | ------------ | --------------------------------------------------------------------------------- |
| `dual-cursor` | `DualCursor` | Desktop dot plus trailing ring cursor with magnetic pull on interactive elements. |

## WebGL

| Name            | Exports                        | What it does                                                               |
| --------------- | ------------------------------ | -------------------------------------------------------------------------- |
| `gradient-lava` | `GradientLava`, `LavaBackdrop` | WebGL animated gradient canvas and an off-screen-pausing backdrop wrapper. |
| `logo-glass`    | `LogoGlass`                    | Liquid-glass WebGL render of a logo mask with a static fallback image.     |

## Notes

- `smooth-scroll` uses Lenis. When mounted it takes over from the CSS `scroll-behavior: smooth` in `app.css` (`lenis.css` sets `html.lenis` to `auto`), so mount it or rely on the CSS, not both.
- The design-studio hero background (Unicorn Studio, a vendored third-party script loading a remote project) was deliberately not ported. `gradient-lava` is the native replacement.
- Shared easings and springs live in [constants.ts](./constants.ts).
- To add a new animation: build it in its group folder, export it from the group `index.ts`, add a `MOTION_CATALOG` entry, a demo `Example` titled with the catalog name, and a row here.
