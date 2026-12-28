Staunch is a violet-led brand with a light theme and a matching dark theme. This system holds every colour, radius, shadow, size and font token of the Staunch app, the real components built from the code (`window.Staunch`), and the marketing pages assembled from them (`window.Staunch.Pages`). The code repository is the source of truth; this artifact is where designers try changes before a developer lands them.

## Rules for Claude (read before editing)

- **Tokens are the source of truth.** Change a look by editing `tokens.json`, never by hard-coding a value in a preview or artboard. A token name is its CSS variable: `color-primary` is `var(--color-primary)`.
- **Use the named colours, not the numbered steps.** Use `color-primary`, `color-success`, `color-warning`, `color-danger`, `color-info` (each with `-soft` and `-strong` where they exist). `color-primary-650` is a position in a family, not a role. Never use a raw hex value or a default Tailwind colour.
- **Components are code; their look is editable in `overrides.css`.** Never edit `components/bundle.js` or `components/bundle.css` (compiled, overwritten on the next sync). To restyle ONE component, write a block in `overrides.css` using its hook class (`.ds-c-Button`). The block restyles that component on every page that uses it and in its preview on this page. Every entry under `components/` lists its hook and how to find it. A change asked for on a page goes in the same block, not on the page: there is only one copy of a component's look. Scope with `[data-page="Landing"] .ds-c-Button` only when the designer says "just on this page".
- **Pictures are files, and `site-assets/` is their one home.** It holds every file in the app's `public/images`, `logos`, `icons` and `videos` folders, at the same paths. Every page draws its pictures from there. To change a picture, replace the file at the SAME path (same name, same format) and every page changes; never repoint a page to a new filename. The canvas keeps its own copy of the pictures its pages draw under `ds/staunch/site-assets/`: after replacing a file here, copy it to the same path in the canvas in the same session (`copy_file`), or the artboards keep the old picture. A new picture goes in the right folder here; the developer adds it to the app on the next pull. **Where does a picture go?** `ASSET-MAP.md` lists, by page and section, which file each page draws (`asset-map.json` has the same for every file, with its size and SHA-256). When a designer names a page or section, look the file up there and say the path back ("replacing `images/healthtech/hero-bg.webp`, Healthtech hero") before you replace it; when the request does not name one, ask. A new picture that no page uses yet goes in the matching folder under a new name; tell the designer it appears on a page only after the developer references it. The `Assets` card shows every file, lets a designer search it, and checks an uploaded file against the folder by content.
- **No new Tailwind classes.** `bundle.css` is prebuilt. Use tokens, classes that already exist, or inline styles that read tokens.
- **Log every change.** Append one entry to `CHANGELOG.md` in the same publish as the change. Never edit or delete an earlier entry. Number them DC-0001, DC-0002 and so on.
- **The canvas shows every page at three widths:** 1440px (desktop), 768px (tablet) and 320px (mobile). Check all three after a change.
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
- A whole page: `<x-import component-from-global-scope="Staunch.Pages.Landing">`. Pages available: `Landing`, `AiServices`, `Healthtech`, `Edtech`, `Proptech`, `Company` (About us) and one `CaseStudy_<slug>` per case study (`backops`, `bliv`, `homebldr`, `instashowing`, `karpa`, `saferhealth`).
- A component demo, as the design-system page shows it: `Staunch.Showcase.<Name>Section`.
- **Links between pages.** On the page canvas every page artboard loads `ds/staunch/canvas-nav.js` after the bundle and sets `window.__STAUNCH_WIDTH__` to its width. A click on an in-app link (`/company`, the Services menu, a case study, the logo) opens that page's artboard at the same width (`Page-<Key>-<width>.dc.html`); a link to a page that has no artboard here (Our work, Privacy policy, 404, Coming soon and the other pages) does nothing. Page artboards are marked `is_interactive` so Play works, and `expand: "fill"` so a page fills the window when opened instead of shrinking to fit. A new page artboard must keep that script, the width line, and its own entry in `canvas.json` with `is_interactive` and `expand: "fill"`.

## Colour

- Text: `fg-default` on `bg-surface` and `bg-canvas`; `fg-secondary` and `fg-muted` for supporting copy; `fg-primary` for violet text; `fg-on-primary` on `bg-primary`; `fg-danger` for errors.
- Surfaces: `bg-canvas` (page), `bg-surface` (cards), `bg-muted`, `bg-raised`. Overlays: `bg-scrim`.
- Borders: `border-subtle`, `border-default`, `border-strong`, `border-focus`.
- The semantic colours (`fg-*`, `bg-*`, `border-*`) switch with the theme. The palette colours (`color-*`) do not.
- The marketing site uses fixed palette colours on fixed light or dark sections (`color-primary`, `color-white`, the `neutral` family).

## Type

Inter for text, Inter Tight for display, labels, links and the `site-*` buttons. DM Mono is for numerical values only (stats, counters, years, step numbers); words next to a number stay in Inter Tight. Pick a size from the Text scale (`body-sm`, `body-base`, `body-lg`, `heading-sm` to `heading-xl`, `display`, `display-sm` to `display-3xl`, `lead`). Phone sizes of the responsive steps are set in code and are not editable here yet.

### Heading styles

| Style | Desktop (1024px up) | Tablet (640 to 1023px) | Mobile (380 to 639px) | Mobile (below 380px) | Token |
|---|---|---|---|---|---|
| H1 | 56/60 | 48/56 | 40/48 | 36/44 | `display-lg` on desktop, `display-md` below |
| H2 | 48/56 | 40/48 | 36/42 | 32/38 | `display-md` on desktop, `display-sm` below |
| H3 | 36/44 | 36/44 | 32/40 | 28/36 | `heading-xl` |
| H4 | 24/32 | 24/32 | 20/28 | 20/28 | `heading-lg`, `heading-md` on mobile |
| H5 | 20/28 | 20/28 | 18/26 | 18/26 | `heading-md`, `heading-sm` on mobile |
| H6 | 18/26 | 18/26 | 16/24 | 16/24 | `heading-sm`, `body-lg` on mobile |

Values are size / line height in px, in Inter Tight. Pick the style by the heading's role on the page. On website pages, page titles use H1, section headings H2, headings of list content in a section (cards, list rows, FAQ questions) H4. Exception: the case study "Overview" title is a label, not a heading (`body-sm`, 12/16, capitals), with 12px between it and its paragraph when they are stacked. Lead statement paragraphs and small labels are not headings for this purpose.

## Timeline cards

The numbered step cards on case study pages.

| Part | Mobile (up to 639px) | Tablet and desktop |
|---|---|---|
| Title (H4) | 20/28 | 24/32 |
| Description | 14/20 (`body-base`) | 16/24 (`body-lg`) |

- Padding 20px, as the `Card` component. Left padding is 36px so the step number does not cover the text.
- Corner radius `radius-xl`.
- 8px between title and description when they are stacked.

## Shape, depth, spacing

- Radius, blur, spacing, z-index and breakpoints are scales; reuse the step within about 3px before asking for a new one.
- Shadows: `shadow-popup` for menus and tooltips, `shadow-modal` for dialogs and sheets.
- Controls are 32, 40 or 48px tall (`sm`, `md`, `lg`).

## Section spacing

One gap between page sections at each breakpoint.

| Breakpoint | Width | Section gap |
|---|---|---|
| Desktop | 1024px and up | 100px |
| Tablet | 640 to 1023px | 64px |
| Mobile | up to 639px | 40px |

- Two sections on the same background share one gap: the total space between them is the value above.
- Where the background changes, each side gets the full gap.
- Media that belongs to the section above it, such as the case-study hero video, sits flush.
- Spacing inside a section is separate and not covered by this rule.

## Hero gap

The space between the bottom of the top navbar and the first item of hero content (label, heading or logo). It is the same on every website page.

| Breakpoint | Width | Hero gap |
|---|---|---|
| Desktop | 1024px and up | 100px |
| Tablet | 640 to 1023px | 64px |
| Mobile | up to 639px | 40px |

- Measure from the navbar's bottom edge (92px from the top of the page), not from the top of the page.
- Hero content starts at this gap. Do not centre it vertically in a tall hero.
- Background pictures, video and decoration can run behind the navbar; the rule is about content.

## Page margins

The space between the side edges of the screen and page content. It applies to content only.

| Breakpoint | Width | Side margin |
|---|---|---|
| Desktop | 1024px and up | 100px |
| Tablet | 640 to 1023px | 64px |
| Mobile | up to 639px | 16px |

- The navbar and hero pictures do not take these margins.
- Grids and cards fill the space between the margins. Centred reading columns may be narrower.
- Swipe rows may run to the screen edge; their first card starts at the margin.

## Hero pictures

On case study pages below 1024px the hero picture is scaled to show in full and is never cropped. On mobile it sits below the hero text.

## Not synced from code

Motion timing, gradients and 14 shadows (they depend on the theme or use `color-mix`) have no place in `tokens.json` and stay code-owned. The shadows that are in `tokens.json` are flattened to literal colours, so a palette change reaches them only after the next sync. The phone-size overrides of the text scale are also code-owned. Refs passed as props do not work on this canvas (it runs React 18); that never affects how a component looks.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.Staunch` (105 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css` and `components/bundle.js` onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="Staunch.<Comp>" …>`. Copy the files under “Files the stylesheets name” below too.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/inter-latin-wght-normal.woff2` and `fonts/inter-tight-latin-wght-normal.woff2` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/inter-latin-wght-normal.woff2` lands on `project/ds/<folder>/fonts/inter-latin-wght-normal.woff2`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| Inter | `fonts/inter-latin-wght-normal.woff2` (weight 100 900) | `read` the file with `project/` in front | `var(--font-sans)` | `inter` |
| Inter Tight | `fonts/inter-tight-latin-wght-normal.woff2` (weight 100 900) | `read` the file with `project/` in front | `var(--font-display)` | `inter-tight` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

**Files the stylesheets name.** Components can need any of them, so on a Design canvas copy every one to the same path under `project/ds/<folder>/`: `site-assets/icons/ui/caret-down.svg`.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, palette, type, spacing, radius, shadow, blur, breakpoint, z-index. (42.6k)

**Guidelines** (the rest of this brand book, a file each)

- `ASSET-MAP.md` · `CHANGELOG.md` · `PROMPTS.md`

**Components** (`api/components/<Comp>.md`, 105)

- **Layout**: `Accordion` — Accordion: A vertically stacked set of interactive headings that each reveal a section of content · `AspectRatio` — Aspect Ratio: Locks content to a fixed aspect ratio · `Card` — Card: White surface with a subtle hairline, radius-xl, no shadow, padding 20 · `Carousel` — Carousel: Embla-based slide carousel with prev/next controls · `Collapsible` — Collapsible: Show and hide content with a trigger · `Divider` — Divider: A 1px line, border-subtle by default. data-tone default is border-default · `GroupContainer` — Group Container: Grouped panel with optional title and action · `IconTile` — Icon Tile: The tinted holder for an icon: leading visual of rows, cards, dialogs and empty states · `PageLayout` — Page Layout: Page frame (1200px max), page header (heading-lg title, no description line, page actions on the right), toolbar and settings rows · `Resizable` — Resizable: Split panes with a draggable handle · `ScrollArea` — Scroll Area: Radix scroll area with branded scrollbar thumb · `Separator` — Separator: Radix separator for horizontal or vertical rules · `Sortable` — Sortable: Drag-and-drop reorderable list
- **Feedback**: `Alert` — Alert: Inline, persistent message on a tinted fill · `Badge` — Badge: Read-only status label, a full pill · `Banner` — Banner: Full-width message bar for the top of a page or section · `Chip` — Chip: Fully rounded pill that filters a list · `EmptyState` — Empty State: Placeholder for lists and pages with no items · `Progress` — Progress: Displays an indicator showing the completion progress of a task, typically displayed as a progress bar · `ProgressCircle` — Progress Circle: The 24px ring that Progress draws for type circular · `Skeleton` — Skeleton: Loading indicators · `StatusDots` — Status Dots: A strip of small dots for recent history, oldest to newest · `Tag` — Tag: Status tags are the soft workflow pills; the pixel-checked specimens are in the Badge section
- **Data display**: `Avatar` — Avatar: Initials, image or icon fallback · `AvatarGroup` — Avatar Group: Overlapping avatars · `BarList` — Bar List: One bar per item, such as referrals per provider · `Chart` — Chart: Recharts wrapper with themed tooltips and config · `DateTile` — Date Tile: A small calendar tile: month over day number, rendered as a with a machine-readable date · `DetailPanel` — Detail Panel: The detail canvas beside a list: header, stats, sections and an optional pinned foot · `EventChip` — Event Chip: An event's title and time as the calendar draws them inside an event box, with a small repeat icon when the event is one of a series · `Kbd` — Kbd: Keyboard key labels for shortcuts and hints · `KeyValueList` — Key Value List: Terms and details in a two-column definition list · `List` — List: A list of records where each row is its own card · `Stat` — Stat: Numbers at a glance: the tile row that opens a management screen, a bar list for a ranking, and a stat inside a card with an optional trend · `StatIcon` — Stat Icon: A round 48px chip that tints an icon by status · `SummaryCard` — Summary Card: A titled card of short rows split by hairlines · `Table` — Table: Data table in a white card: tinted header with a required icon per column, hover and selected row wash, sort chevron on header hover, 48px rows · `Timeline` — Timeline: An ordered list of events or stages with a marker, a title and a line of detail · `Tree` — Tree: Hierarchical list for files, folders and categories · `TruncatedText` — Truncated Text: A single line of text that ends in an ellipsis when it does not fit its parent
- **Navigation**: `Breadcrumb` — Breadcrumb: Ancestors are fg-secondary links, the current page is fg-default and medium · `Command` — Command: Command palette / searchable action list · `FormPageHeader` — Form Page Header: Sticky header for create/edit forms with back and actions · `Pagination` — Pagination: Summary on the left, Previous, page numbers and Next on the right · `Sidebar` — Sidebar: Collapsible app navigation with grouped items, count badges, and DS icons that switch to the active treatment · `Stepper` — Stepper: Steppers convey progress through numbered steps · `SubNav` — Sub Navigation: Vertical navigation for one area of the product, for example account settings · `TabCount` — Tab Count: The count pill inside a tab · `TabRow` — Tab Row: Underline tabs on the left, filters on the right, over one hairline · `Tabs` — Tabs: Underline tabs switch the views of a page or list; pill tabs sit inside panels
- **Actions**: `Button` — Button is the single action control: use it for every click that does something, and a link only for navigation · `CopyInput` — Copy Input: Read-only or editable input with a copy action · `Toggle` — Toggle: Pressed/unpressed control for binary UI state · `ToggleGroup` — Toggle Group: Group of toggles for single or multiple selection
- **Components**: `ButtonSite` — Button, site: Marketing-site buttons: DM Mono uppercase label, 8px corners, 40px (md) or 52px (lg) · `CalendarGrid` — Calendar Grid: The month grid on its own: header with year and month steps, weekday row, 40px day cells and an optional Clear and Today footer · `CrudScreen` — CrudScreen · `SiteSections` — Site sections: Whole-page marketing sections with their own motion (About, AI and home pages)
- **Case study**: `CaseStudyHero` — Case study: hero: Shared page blocks of the case study pages: heroes, overview, stats and the screens strip · `CaseStudyMotion` — Motion library: case study: Motion items extracted from the case study pages · `CaseStudyStory` — Case study: story: The story blocks of the case study pages: challenge, solution, integrations, tech stack and related work
- **Forms and inputs**: `Checkbox` — Checkbox: 18px box with 8px radius · `ChoiceCard` — Choice Card: Radio or checkbox rows inside a choice list, for when each option needs a short explanation · `ChoiceList` — Choice List: A vertical stack of choice cards with an 8px gap · `Combobox` — Combobox: A searchable select: the search icon, the typed text and a caret live in the field itself · `CountrySelect` — Country Select: The country picker inside Phone Input: flag and calling code as one trigger that opens a listbox (combobox role) · `DatePicker` — Date Picker: A date field with a calendar popover for one date or a range · `Dropdown` — Dropdown: A button styled as the select with a listbox of options, for options that need more than text: avatars, descriptions, groups · `Field` — Field: A column that wraps a label, a control and its hint or error: 4px between the parts and 6px from the label to the control · `FileUploader` — File Uploader: A dashed drop zone and a row per file · `ImageUploader` — Image Uploader: A profile photo or logo with its actions beside it · `Input` — Input: A 12px-radius box that holds the real input, with an optional icon, prefix, suffix and trailing button · `InputClear` — Input Clear: Round 20px clear button with an x glyph, the last child of a search field once it holds text · `InputHelper` — Input Helper: The message under a control: body-sm text with a 16px icon, 4px gap and a 4px top margin · `Label` — Label: Field label in label-base · `MultiSelect` — Multi Select: Searchable multi-select · `Otp` — OTP: Six single-digit boxes in two groups of three with a minus between · `PasswordRules` — Password Rules: The checklist under a new-password field · `PhoneInput` — Phone Input · `Radio` — Radio: 20px circle · `Search` — Search: Debounced, URL-synced search field: an input with a search icon and, once it holds text, the round clear button · `Segmented` — Segmented: Pick one of two to five options that change a view or setting at once · `Slider` — Slider: An input where the user selects a value from within a given range · `Switch` — Switch · `Textarea` — Textarea: One element with the same box as the input: minimum height 96px, vertical resize. sm and md look the same; lg uses 16px type and 16px padding · `TimeRangePicker` — Time Range Picker: A time field with a popover of scrolling columns: hour, minute and, for 12-hour time, AM or PM
- **Overlays**: `ContextMenu` — Context Menu: Contextual actions · `Dialog` — Dialog: A window overlaid on the page that renders the content underneath inert · `Drawer` — Drawer: An off-canvas panel that uses the same header, body, and footer as Dialog · `DropdownMenu` — Dropdown Menu: Action menu triggered from a button · `HoverCard` — Hover Card: Preview card shown on hover or focus · `Popover` — Popover: An anchored panel for a choice that needs more than a menu: search, grouped options, a no-results state and a short inline form · `Sheet` — Sheet: Side panel overlay for secondary flows · `Toast` — Toast: A floating notification for short feedback · `Tooltip` — Tooltip: Short label for an icon or truncated text: one dark pill on bg-inverse with fg-inverse and a diamond arrow
- **Motion**: `Motion` — Motion: Entrance motion from the design file, written once in motion.css and applied by layouts and primitives · `MotionButtonText` — Motion: button and text: Named animations from the design studio site: rolling buttons and links, scroll-filled and blur-in headings · `MotionGl` — Motion: WebGL: WebGL backgrounds · `MotionLoop` — Motion: loops: Endless loops driven by motion (no CSS keyframes) · `MotionMedia` — Motion: media: Slideshows, fanned cards and in-view tiles · `MotionPointer` — Motion: pointer: Pointer-driven effects · `MotionReveal` — Motion: reveal: Entrances, collapsing panels, the burger icon and the dropping menu · `MotionScroll` — Motion: scroll: Scroll-linked effects driven by motion
- **Foundations**: `Typography` — Typography: Staunch type styles · `Assets` — Browser for site-assets/, the one home of every picture, logo, icon and video of the app
