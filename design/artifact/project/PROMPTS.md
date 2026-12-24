# Prompts that work

Ask Claude in plain words, with a screenshot when you have one. Name the artboard and the width. Open the "responsive" artboard of a page, pick a width (320 to 1920px), press "Copy for Claude" and paste what it copies; the 1440 artboard is the desktop view.

**Restyle everything (Tier 1)**
- "Make the primary violet a little warmer." Claude edits `color-primary` and its related steps in `tokens.json`.
- "Round the cards more." Claude changes the radius token the cards use.
- "Make dark mode surfaces slightly lighter." Claude edits the dark values of `bg-surface`.

**Restyle one component everywhere (overrides.css)**
- "Make every button square with no rounding." Claude writes a `/* Button */` block in `overrides.css`; all pages and the Button preview change.
- "On this page the cards look too heavy." If you mean this page only, say so; otherwise the Card block changes on every page.

**Change a picture**
- "Is this image already in the assets? (attach it)" Claude checks it by content against `asset-map.json`. You can also use "Browse from files" in the Assets card.
- "Replace the Healthtech hero image with this one." Claude replaces the file in `site-assets/images/healthtech/` at the same path and copies it to the canvas.

**Rearrange a page (Tier 2)**
- "On the Healthtech page, move the compliance cards above the case studies. Show it at 390 too."
- "On Home, here is a screenshot of what I want the hero to look like. Match it using the existing components."

**Ask for something new (Tier 3)**
- "We need a pricing table with three columns. Draw it on a new artboard and write it up as a change request."

**Checks to ask for**
- "Does this still use only tokens? List any hard-coded value."
- "Show every artboard I changed at 1440 and 390."
- "Summarise this session's changes for the developer."

**Good habits**
- One change per prompt; one entry per change in `CHANGELOG.md`.
- Say which tier you expect. If unsure, ask: "Which tier is this change?"
- Don't ask Claude to edit `components/bundle.js`: it is generated. Component looks go in `overrides.css`, pictures are replaced in `site-assets/` at the same path.
