Staunch is a violet-led brand with a light theme and a matching dark theme. This system holds every colour, radius, shadow, size and font token of the Staunch app, the real components built from the code (`window.Staunch`), and the marketing pages assembled from them (`window.Staunch.Pages`). The code repository is the source of truth; this artifact is where designers try changes before a developer lands them.

## Rules for Claude (read before editing)

- **Tokens are the source of truth.** Change a look by editing `tokens.json`, never by hard-coding a value in a preview or artboard. A token name is its CSS variable: `color-primary` is `var(--color-primary)`.
- **Use the named colours, not the numbered steps.** Use `color-primary`, `color-success`, `color-warning`, `color-danger`, `color-info` (each with `-soft` and `-strong` where they exist). `color-primary-650` is a position in a family, not a role. Never use a raw hex value or a default Tailwind colour.
- **Components are code; their look is editable in `overrides.css`.** Never edit `components/bundle.js` or `components/bundle.css` (compiled, overwritten on the next sync). To restyle ONE component, write a block in `overrides.css` using its hook class (`.ds-c-Button`). The block restyles that component on every page that uses it and in its preview on this page. Every entry under `components/` lists its hook and how to find it. A change asked for on a page goes in the same block, not on the page: there is only one copy of a component's look. Scope with `[data-page="Landing"] .ds-c-Button` only when the designer says "just on this page".
- **Pictures are files, and `site-assets/` is their one home.** It holds every file in the app's `public/images`, `logos`, `icons` and `videos` folders, at the same paths. Every page draws its pictures from there. To change a picture, replace the file at the SAME path (same name, same format) and every page changes; never repoint a page to a new filename. The canvas keeps its own copy of the pictures its pages draw under `ds/staunch/site-assets/`: after replacing a file here, copy it to the same path in the canvas in the same session (`copy_file`), or the artboards keep the old picture. A new picture goes in the right folder here; the developer adds it to the app on the next pull. **Where does a picture go?** `ASSET-MAP.md` lists, by page and section, which file each page draws (`asset-map.json` has the same for every file, with its size and SHA-256). When a designer names a page or section, look the file up there and say the path back ("replacing `images/healthtech/hero-bg.webp`, Healthtech hero") before you replace it; when the request does not name one, ask. A new picture that no page uses yet goes in the matching folder under a new name; tell the designer it appears on a page only after the developer references it. The `Assets` card shows every file, lets a designer search it, and checks an uploaded file against the folder by content.
- **No new Tailwind classes.** `bundle.css` is prebuilt. Use tokens, classes that already exist, or inline styles that read tokens.
- **Log every change.** Append one entry to `CHANGELOG.md` in the same publish as the change. Never edit or delete an earlier entry. Number them DC-0001, DC-0002 and so on.
- **Check every page at 1440px and 390px.** Mobile is first-class: headings and icon buttons share one row, buttons use the small size on phones, stacked cards have one consistent gap.
- **Cards and links.** A whole case-study card is one link. Never hide a call to action behind an overlapping sibling. "Featured in" arrows are real external links.
- **Photos.** No dark overlay or black shadow on photos; fill the full frame.
- **Numbers and copy match across pages.** The home page is the source of truth for figures such as `$50M+`.
- **Motion.** A plain opportunity-style card looks too simple: counters, sweeps and live dots are part of the style. Stroke and border animations are slow (about 3.6s).
- **Navbar tone.** Mark a light section with `data-nav-tone="on-light"` so the light bar stays legible.

## The three tiers of change

1. **Token change (Tier 1).** A colour, radius, shadow, blur, spacing, breakpoint, z-index or font value in `tokens.json`. It reaches every component at once in this artifact and lands in the code with one command. This is the preferred way to restyle.
2. **Page change (Tier 2).** A new layout or arrangement on an artboard, built from existing components. The developer translates the artboard into the app's page code.
3. **Component change (Tier 3).** A look change to one component goes in `overrides.css` and shows everywhere at once; the developer later turns the block into component code. A new component, a new variant or new behaviour cannot be done in CSS: write it up as a change request in `CHANGELOG.md` with the artboard that shows it. Either way, add the changelog entry.

Type sizes are an exception: editing the text scale updates the type specimens and artboards, but components are compiled, so a type change in a component is a Tier 3 request.

## Using this system on a Design canvas

The component global is `Staunch`. Load `tokens.css` first, then `components/bundle.css`, then `overrides.css`, then `components/bundle.js`. Skip React: the canvas supplies it. Set `window.__STAUNCH_ASSETS__` to the folder of `site-assets/` before rendering (on the canvas copy: `'ds/staunch/site-assets/'`).

- A component: `<x-import component-from-global-scope="Staunch.Button" variant="primary" size="md">Save</x-import>`.
- A whole page: `<x-import component-from-global-scope="Staunch.Pages.Landing">`. Pages available: `Landing`, `AiServices`, `Healthtech`, `Edtech`, `Proptech`, `OurWork`, `PrivacyPolicy`, `NotFound`, `ComingSoon` and one `CaseStudy_<slug>` per case study.
- A component demo, as the design-system page shows it: `Staunch.Showcase.<Name>Section`.
- **Links between pages.** On the page canvas every page artboard loads `ds/staunch/canvas-nav.js` after the bundle and sets `window.__STAUNCH_WIDTH__` to its width. A click on an in-app link (`/our-work`, the Services menu, a case study, the logo) opens that page's artboard at the same width (`Page-<Key>-<width>.dc.html`); unknown paths open the 404 artboard. Page artboards are marked `is_interactive` so Play works, and `expand: "fill"` so a page fills the window when opened instead of shrinking to fit. Each page also has a responsive artboard (`Page-<Key>-responsive`): a toolbar with width presets from 320 to 1920px, a slider and a number box, and the page in an iframe (built inline from `ds/staunch/frame-pre.js`, the bundle and `frame-boot.js`) exactly that wide, so media queries and scroll behave as on a device. The toolbar shows page and width, and "Copy for Claude" copies `Screen: <page>, <width>px wide. Change:` for pasting into the chat. Changes a designer asks for at a width go in `overrides.css` inside an `@media (width ...)` block; the 1440 artboard stays the desktop view. A new page artboard must keep that script, the width line, and its own entry in `canvas.json` with `is_interactive` and `expand: "fill"`.

## Colour

- Text: `fg-default` on `bg-surface` and `bg-canvas`; `fg-secondary` and `fg-muted` for supporting copy; `fg-primary` for violet text; `fg-on-primary` on `bg-primary`; `fg-danger` for errors.
- Surfaces: `bg-canvas` (page), `bg-surface` (cards), `bg-muted`, `bg-raised`. Overlays: `bg-scrim`.
- Borders: `border-subtle`, `border-default`, `border-strong`, `border-focus`.
- The semantic colours (`fg-*`, `bg-*`, `border-*`) switch with the theme. The palette colours (`color-*`) do not.
- The marketing site uses fixed palette colours on fixed light or dark sections (`color-primary`, `color-white`, the `neutral` family).

## Type

Inter for text, Inter Tight for display, DM Mono for labels and the `site-*` buttons. Pick a size from the Text scale (`body-sm`, `body-base`, `body-lg`, `heading-sm` to `heading-xl`, `display`, `display-sm` to `display-3xl`, `lead`). Phone sizes of the responsive steps are set in code and are not editable here yet.

## Shape, depth, spacing

- Radius, blur, spacing, z-index and breakpoints are scales; reuse the step within about 3px before asking for a new one.
- Shadows: `shadow-popup` for menus and tooltips, `shadow-modal` for dialogs and sheets.
- Controls are 32, 40 or 48px tall (`sm`, `md`, `lg`).

## Not synced from code

Motion timing, gradients and 14 shadows (they depend on the theme or use `color-mix`) have no place in `tokens.json` and stay code-owned. The shadows that are in `tokens.json` are flattened to literal colours, so a palette change reaches them only after the next sync. The phone-size overrides of the text scale are also code-owned. Refs passed as props do not work on this canvas (it runs React 18); that never affects how a component looks.
