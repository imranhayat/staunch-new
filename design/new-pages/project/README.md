# Staunch website: new pages

Three new pages are designed here from scratch: Web app development, Mobile app development, Custom software development. Each has a 1440, 768 and 320 board (`Page-<Name>-<width>.dc.html`). They are new designs, not edits of the existing pages. When a page is done, the developer pulls these boards and builds it in the app.

The design system is the existing **Staunch** design system, copied under `ds/staunch/`. Its README rules (tokens, components, type, motion) all apply.

## What this canvas is for

You draw three new pages here from scratch: Web app development, Mobile app development and Custom software development. Each page has a 1440, a 768 and a 320 board. You can build a page from the sections the existing Staunch pages already use, and add your own where the design needs something new.

## 1. Find the section you want

- Open the board "Sections library" (to the right of the page boards). Every section is drawn there, one under the other, each under a purple bar that shows its name and the line to copy.
- The same list, with a one-line description, is in README.md, and in the table at the end of this guide.
- Scroll the library: some sections animate or pin while you scroll, as they do on the site.

## 2. Add it to a page

Ask Claude in the canvas chat, and name the board, the section and the place. For example:

- "On Web app 1440, add LogoWall under the navbar, then WhyStaunchSection, then FaqSection."
- "On Mobile app 320, put TestimonialsSection before CtaBanner."
- "Remove the placeholder on Custom software 1440 and add ProptechCasesSection."

Or edit the board yourself. A section is one line inside the page's main area. The sections run top to bottom in the order of the lines:

```html
<main id="main">
  <x-import component-from-global-scope="Staunch.Sections.WhyStaunchSection"></x-import>
  <x-import component-from-global-scope="Staunch.Sections.LogoWall"></x-import>
  <div style="padding: 100px 24px"> ...your own section, drawn with tokens... </div>
  <x-import component-from-global-scope="Staunch.Sections.FaqSection" category="healthtech"></x-import>
  <x-import component-from-global-scope="Staunch.Sections.CtaBanner"></x-import>
</main>
```

- Put sections inside <main id="main">. Leave the navbar and footer lines as they are.
- A starter board has one placeholder block in main (the page title). Delete it when you add the first section.
- There are no hero sections in the library: draw each page's hero yourself (step 7) as the first block under the navbar, and leave room for the fixed navbar (about 100px at the top).

## 3. Repeat on the other two widths

Add the same lines to the 768 and 320 boards of the same page. The sections adapt to the width by themselves, so the lines are identical. Then check each board by scrolling it top to bottom.

## 4. Options

A few sections take an option as an attribute on the line. FaqSection takes category="ai", "healthtech" or "proptech" to choose its questions. Ask Claude for the options of any other section before relying on one.

## 5. Rules for sections

- Do not put a section inside a box that has overflow, a fixed height or a transform: sections that pin while you scroll (HealthtechCapabilitiesSection, HealthtechShowcaseSection, ComplianceSection) stop working there.
- Do not add margin or padding around a section to fix spacing. The sections keep the site spacing (40px, 64px or 100px between sections, by width). Stack them one after another.
- The text and pictures of a section come from the page it was built for and cannot be retyped on the board. For other wording, see "When a section is almost right".
- Videos are not in this canvas (file limit), so a section that has a background video shows its still picture.
- Links to the existing pages do nothing here, because those pages are not in this canvas.

## 6. When a section is almost right

- Different wording or pictures: write it in CHANGELOG.md as a change request ("WhyStaunchSection on Web app: heading X, figures Y") and use the section as it is for now. The developer applies it in the app.
- Different layout: draw your own section instead (next step), copying the look of the section you started from.
- A small look change to one component (a button, a card): add a rule to ds/staunch/overrides.css, as the design system README describes.

## 7. Draw your own section next to the existing ones

Put your own markup between two section lines. Use tokens only: var(--color-primary), var(--color-white), the neutral colours, var(--radius-*), var(--spacing-*), var(--text-*). Never a raw hex value, a default Tailwind colour or a one-off shadow. Use the Staunch components for buttons, cards and tags (Staunch.Button, Staunch.Card and so on). Keep the content column at 1240px, with the page gutter of 16px (phone), 64px (tablet) and 100px (desktop). Type: Inter for text, Inter Tight for headings and buttons, DM Mono only for numbers.

## 8. Log every change

Add one entry to CHANGELOG.md (DC-0001, DC-0002 and so on) in the same save as the change: the board, the section names you used, and anything you drew or asked for by hand. The developer builds the page in the app from the boards and this log. Never edit or delete an earlier entry.

## Section reference

### Home

| Name | What it is |
|---|---|
| `LogoWall` | Reel of client logos. |
| `WhyStaunchSection` | Why Staunch: proof points in cards. |
| `FeaturedGrid` | Featured in: press and partner tiles. |

### Shared by several pages

| Name | What it is |
|---|---|
| `TestimonialsSection` | Client video testimonials. |
| `CtaBanner` | Closing call-to-action banner with the "Let’s talk" button. One banner, the same on every page. |
| `TeamCarousel` | Carousel of team and event photos. |
| `FaqSection` | FAQ accordion. Option: category="ai", "healthtech" or "proptech" picks the questions. |
| `OutcomeStatsSection` | Heading and outcome figures (the AI services wording). |

### AI services

| Name | What it is |
|---|---|
| `AiOpportunitiesSection` | Opportunity cards with counters. |
| `AiCapabilitiesSection` | What we build with AI. |
| `AiIndustrySection` | Industries served. |

### Healthtech

| Name | What it is |
|---|---|
| `HealthtechCapabilitiesSection` | Capabilities stage with a phone and ribbons. Pins while you scroll. |
| `HealthtechShowcaseSection` | Product showcase with tabs. |
| `ComplianceSection` | Compliance cards and badges. Pins while you scroll. |

### Edtech

| Name | What it is |
|---|---|
| `EdtechSolutionsSection` | Solutions grid. |
| `EdtechServeSection` | Who we serve. |

### Proptech

| Name | What it is |
|---|---|
| `ProptechCasesSection` | Proptech case studies. |
| `ProptechSolutionsSection` | Solutions grid. |

### About us

| Name | What it is |
|---|---|
| `CompanyIntro` | Intro statement. |
| `ValuesSection` | Company values. |
| `StorySection` | Our story: chapters. |
| `EngagementSection` | Engagement models diagram. |

Every shared component also exists as `Staunch.<Name>` (`Staunch.Button`, `Staunch.Card` ...) and the design system demo sections as `Staunch.Showcase.<Name>`.

## Rules for Claude

- Add a section by adding its `x-import` line inside `<main id="main">` of the board, in the order asked, on every width asked. Never redraw an existing section as markup.
- Keep the head lines of a board (tokens, bundle, overrides, `canvas-nav.js`, the `__STAUNCH_WIDTH__` line), the `data-site="staunch"` wrapper, the navbar and footer lines, and the board's entry in `canvas.json`.
- Own sections: tokens only (no raw hex, no default Tailwind colour), Staunch components, content column 1240px.
- Log every change in `CHANGELOG.md` (DC-NNNN, never edit earlier entries).
- Developer: the repo mirror is `design/new-pages/`; see `design/RUNBOOK.md`, "New pages canvas".
