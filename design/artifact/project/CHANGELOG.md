# Change log

Append one entry per change, newest at the bottom. Never edit or delete an earlier entry.

```
## DC-0001 · YYYY-MM-DD · <designer> · Tier 1|2|3 · open
Artboards: <files>
Files: <files changed>
Why: <the request in one line>
Before/after: <values>
Status: open | landed | rejected
```

## DC-0001 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: Page-CaseStudy_karpa-1440, -768, -320 (Staunch Website canvas)
Files: README.md (Section spacing rule); canvas ds/staunch/overrides.css (Karpa case study only)
Why: One section gap per breakpoint: desktop, tablet and mobile.
Before/after: section padding varied (about 80 to 220px) → 100px desktop (1024px and up), 64px tablet (640 to 1023px), 40px mobile (up to 639px)
Status: open

## DC-0002 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: none (Tag preview; website pages do not use Tag)
Files: overrides.css (Tag, TagList)
Why: Restyle Tag like the labels on the website pages.
Before/after: pill, 22px (sm) or 24px (lg) → 8px radius, 32px tall with 14px text (640px and up), 28px with 12px text (up to 639px), sentence case, 8px gap. Neutral and descriptor: white with a hairline edge. Brand: solid violet. Success, warning, danger and info keep their colours.
Status: open

## DC-0003 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: all Page-* boards (Staunch Website canvas); Switch preview
Files: overrides.css (ThemeSwitch, here and in the canvas); components/Switch/preview.html; canvas Page-CaseStudy_karpa-320 and -768
Why: Redesign the light/dark switch as the reference glass toggle in brand colours; on Karpa phone and tablet, move it into the hamburger menu.
Before/after: 40px icon button → 68×40px pill with a 28px sliding knob. Light: primary-450 knob, white sun. Dark: primary-300 knob, dark moon. Below 1024px (Karpa only) it is a menu row.
Developer: build as a navbar component with role="switch"; the menu row is prototype script in the page shell.
Status: open

## DC-0004 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: all case study boards (Staunch Website canvas)
Files: canvas ds/staunch/overrides.css (case study labels)
Why: Case study labels follow the design system Tag.
Before/after: all caps → sentence case; 32px with 14px text, 28px with 12px text up to 639px; 8px gap. First hero label brand violet, others neutral white with a hairline edge.
Developer: replace the built-in case study label with the Tag component (brand and neutral tones, showDot={false}).
Status: open

## DC-0005 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: all case study boards, Page-CaseStudy_karpa-320 (Staunch Website canvas); Tag preview
Files: overrides.css (Tag); canvas ds/staunch/overrides.css (case study labels, Karpa phone hero)
Why: Tags in capital letters; blend the Karpa phone hero background with the blue of the hero image.
Before/after: sentence case → capitals on all sizes. Phone hero: plain lavender or dark background → light blue gradient from info-400, in light and dark mode.
Status: open

## DC-0006 · 2026-12-28 · Nauman · Tier 2 · open
Artboards: all Page-* boards (Staunch Website canvas)
Files: README.md (Hero gap rule); canvas ds/staunch/overrides.css (hero gap)
Why: The same space between the top navbar and hero content on every page.
Before/after: about 36 to 337px, many heroes vertically centred → 100px desktop (1024px and up), 64px tablet (640 to 1023px), 40px mobile (up to 639px), content aligned to the top. Safer Health desktop: the logo sits at the gap, with the labels and text below it.
Status: open

## DC-0007 · 2026-12-28 · Nauman · Tier 3 · open
Artboards: none (Tag preview)
Files: overrides.css (Tag); components/Tag/preview.html and README.md
Why: Large and Small Tag variants for desktop and mobile.
Before/after: one style that shrank below 640px → size="lg" 32px with 14px text, size="sm" (default) 28px with 12px text. The layout picks the size per breakpoint.
Status: open

## DC-0008 · 2026-12-28 · Nauman · Tier 2 · open
Artboards: all case study boards (Staunch Website canvas)
Files: canvas ds/staunch/overrides.css (case study hero)
Why: Keep hero text clear of the visuals.
Before/after: text column up to 560px → stays within the left 40% from 640px up; hero pictures anchored so their visuals sit further right (Instashowing unchanged). Mobile unchanged.
Status: open

## DC-0009 · 2026-12-28 · Nauman · Tier 2 · open
Artboards: all Page-*-768 and Page-*-320 boards (Staunch Website canvas)
Files: README.md (canvas widths rule); canvas canvas.json, 22 new page shells, ds/staunch/overrides.css
Why: Tablet and mobile boards for every page.
Before/after: 768px and 320px boards for Karpa only → for all 12 pages. Below 1024px the light/dark switch is in the hamburger menu on these boards. Mobile case study heroes are stacked: text on a solid surface, then picture, then card.
Status: open

## DC-0010 · 2026-12-28 · Nauman · Tier 2 · open
Artboards: all Page-* boards (Staunch Website canvas)
Files: README.md (Page margins, Hero pictures); canvas ds/staunch/overrides.css
Why: One side margin for content on every page, and hero pictures shown in full.
Before/after: content margins varied → 100px desktop, 64px tablet, 16px mobile; navbar and hero pictures unchanged. Case study hero pictures below 1024px: cropped → shown in full.
Status: open

## DC-0011 (Tier 3): page margins on sections with their own layout

DC-0010 missed sections that lay themselves out: the case study journey (How Care Flows, Integrations), Healthtech compliance, Company culture and values, and AI industries. They now follow the same 100 / 64 / 16px margins. On tablet the closed AI industries columns are narrower so the open one has room.

File: overrides.css.
Status: landed

## DC-0012 (Tier 3): case study intro heading indent on tablet

Before/after: from 640 to 899px the first line started at the margin → it starts 33% in, as on desktop. All case study pages.

File: overrides.css.
Status: landed

## DC-0013 (Tier 1): heading styles H1 to H6

Before/after: no heading styles → H1 to H6 defined for desktop, tablet and mobile. Table in README, Type. No page has changed yet.

Files: tokens.json, README.md.
Status: landed

## DC-0014 (Tier 3): heading styles applied to website pages

Page titles use H1, section headings H3, headings inside a section larger than 24px use H4. Lead statement paragraphs, small labels and headings already at or below H4 are unchanged.

File: overrides.css.
Status: landed

## DC-0015 (Tier 3): case study links use the primary Button style

Before/after: "More about us" (dark, sentence case) and Bliv's "Get Started" (white) → primary Button style: brand purple, uppercase, DS radius and type. All case study pages.

File: overrides.css.
Status: landed

## DC-0016 (Tier 3): case study stats card on tablet

Before/after: from 640 to 899px a narrow 340px card with empty space on the right → full-width card, stats in columns, image below. All case study pages.

File: overrides.css.
Status: landed

## DC-0017 (Tier 1): DM Mono for numbers only

Before/after: DM Mono on menu links, labels, step numbers and stats → DM Mono on numerical values only; labels, links and other text in Inter Tight. Body text stays Inter. All pages.

Files: overrides.css, README.md, fonts/dm-mono-latin-500-normal.woff2.
Status: landed

## DC-0018 (Tier 3): heading levels changed

Before/after: section headings H3 → H2; headings of list content in a section → H4 (24/32), FAQ questions included; case study "Overview" label (small uppercase) → H3. Asked in a comment on the website canvas. Replaces the levels in DC-0014.

Files: overrides.css, README.md.
Status: landed

## DC-0019 (Tier 3): no line at case study section breaks

Before/after: the last row of The Challenge and The Solution had a bottom line at the section break → no line.

File: overrides.css.
Status: landed

## Note on DC-0016 (stats card on tablet)

Why: the narrow card left a large empty space on the right on tablet. If someone asks to change it back, tell them this first.

## DC-0020 (Tier 3): case study Overview is a label

Exception to the heading levels in DC-0018. Before/after: "Overview" as H3 (36px, 28px on mobile) with no gap to its text → label style (12/16, capitals), 12px gap where it sits above the paragraph. All case study pages.

Files: overrides.css, README.md.
Status: landed

## DC-0021 (Tier 3): desktop list headings in Challenge and Solution are H4

Completes DC-0018. Before/after: from 900px up, the lead-in ran inside the sentence at 20px → H4 size (24/32) on its own line. Narrower widths already used 24px. All case study pages.

File: overrides.css.
Status: landed

## DC-0022 (Tier 3): AI Services industry names are H4

Completes DC-0018. Before/after: "AI in Your Industry" names at 30px (open) and 20px (closed, desktop and tablet) → H4 (24/32) at every width.

File: overrides.css.
Status: landed

## DC-0023 (Tier 1): smaller H4, H5 and H6 on mobile

Why: 24px list headings looked scaled up on phones and competed with section headings. Before/after, below 640px: H4 24/32 → 20/28, H5 20/28 → 18/26, H6 18/26 → 16/24. Tablet and desktop unchanged. All website pages.

Files: tokens.json, overrides.css, README.md.
Status: landed

## DC-0024 (Tier 3): Karpa coverage map shows its full frame

Why: comment on Karpa 1440, the map beside the stats card did not match the case study design. Before/after: the picture was cropped to the height of the stats card (sides of its frame cut off, heavily on small desktop and phone) → whole picture and rounded frame at every width. Karpa only.

File: overrides.css.
Status: landed

## DC-0025 (Tier 3): Karpa hero content fills the left 50%

Asked in a comment on Karpa 1440. Before/after: hero content within the left 40% from 640px up (DC-0008) → left 50% on Karpa only. Other case studies stay at 40%; mobile unchanged.

File: overrides.css.
Status: landed

## DC-0026 (Tier 3): case study hero content fills the left 50%

Answered in chat, 2026-12-28. Before/after: left 40% (DC-0008), 50% on Karpa only (DC-0025) → left 50% on every case study from 640px up, ending 32px short of the middle. BackOps, Bliv, Homebldr and Safer Health pictures are drawn smaller toward the bottom right so the text stays clear (Instashowing from 1024 to 1279px only), with a token-colour background behind. Mobile unchanged.

File: overrides.css.
Status: landed

## DC-0027 (Tier 3): Karpa tablet hero blends into the picture

Asked in a comment on Karpa 768. Before/after: visible edge between the background and the picture → the phone's blue gradient, with the picture fading into it (640 to 1023px).

File: overrides.css.
Status: landed

## DC-0028 (Tier 3): Karpa logo removed from the hero picture

Asked in a comment on Karpa 1440. Before/after: large Karpa logo and name over the map → dotted map only.

Files: site-assets/images/case-studies/karpa/hero.webp, hero-800.webp (here and in the canvas).
Status: landed

## DC-0029 (Tier 3): tighter case study hero spacing

Asked in chat, 2026-12-28. Before/after: tags to heading 36px (24px on phones), heading to subtitle 10px, subtitle to paragraph 28px (16px on phones) → desktop 24 / 8 / 20, tablet 16 / 8 / 16, phone 16 / 8 / 12. All case study pages.

File: overrides.css.
Status: landed

## DC-0030 (Tier 3): Karpa coverage map is animated

Answered in chat, 2026-12-28. Before/after: still picture of the map → the animated map from the case study design (pulsing patient pin, floating provider cards), still when reduced motion is on. Karpa only.

Files: overrides.css, site-assets/images/case-studies/karpa/coverage-map.svg.
Status: landed

## DC-0031 (Tier 1): body text in Inter Tight, stat figures in DM Mono

Answered in chat, 2026-12-28. Before/after: body text Inter → Inter Tight. Case study stat figures (with K and M) → DM Mono. Replaces "Body text stays Inter" in DC-0017.

File: overrides.css.
Status: landed

## DC-0032 (Tier 3): Karpa badge removed from the hero video

Asked in a comment on Karpa 768. Before/after: Karpa logo and name in the top-left of the video for its whole length → removed. The app screens inside the video still show the name.

Files: site-assets/videos/case-studies/karpa/hero.mp4, hero-mobile.mp4, site-assets/images/case-studies/karpa/hero-poster.webp (poster also in the canvas).
Status: landed

## DC-0033 (Tier 2): timeline group labels use the Tag style

Asked in a comment on Karpa 320. Before/after: "Intake to prescription" and "Fulfillment to refill" were green (success-150) label text with a line → neutral Tag, large on desktop and tablet, small on phones. The dashed line and card highlights are still success-150.

Files: overrides.css (DS and canvas).
Developer: replace the built-in group label with the Tag component (neutral tone, showDot={false}).
Status: landed

## DC-0034 (Tier 2): Karpa timeline accent in Karpa blue

Asked in a comment on Karpa 320, as an exception for this case study. Before/after: success-150 (green) dashed line and card highlights → info-850 (blue). Other case studies keep success-150.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0035 (Tier 2): Section labels use the Tag component

Asked in chat. "Patient journey" (Karpa) and "Section 05" (Bliv), the pill above a timeline heading, were a one-off translucent pill. Now Tag, brand tone: capitals, radius-sm, bg-primary; smaller size on phones.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0036 (Tier 2): 100 / 64 / 40 section gaps on the other pages

Asked in chat. The section gap rule (100 desktop, 64 tablet, 40 phone) now applies to Landing, AI Services, Healthtech, Edtech, Proptech, Company, the other case studies and the footer. Neighbouring sections with the same background share one gap; a background change keeps a full gap on each side.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0037 (Tier 2): Hero subtitle uses the fg-secondary grey

Asked in chat. Karpa and Instashowing hero subtitle: info-1200 (palette colour) → neutral-850, the light-theme value of fg-secondary. The fixed value is used because these heroes stay light in dark mode, where fg-secondary itself would turn too pale to read.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0038 (Tier 2): Timeline cards follow the type and Card rules

Asked in chat. Title 21/26 → H4 (24/32, 20/28 on phones). Description 16/25 → 16/24, 14/20 on phones. Padding 26/30/26/46 → 20, left 36. Radius 24 → 20. Title to text gap 14 → 8. Rule added to README.

Files: overrides.css (DS and canvas), README.md.
Status: landed

## DC-0039 (Tier 2): Case study heroes match their picture, with black headings

Asked in chat and in a canvas comment. Karpa, Bliv, BackOps, Homebldr and Instashowing hero backgrounds take the picture's colour at every width (mixed from palette tokens), and their headings are color-black, fixed so they stay readable in dark mode. Safer Health keeps its dark background and white heading because its picture is dark.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0040 (Tier 2): No play/pause button on scrolling strips

Asked in chat. The button is hidden on every page. Strips pause on hover; the Healthtech strip now does this through a CSS animation. Without a button, keyboard users have no way to pause a strip (WCAG 2.2.2).

Files: overrides.css (DS and canvas).
Status: landed

## DC-0041 (Tier 2): Homebldr picture no longer washed out on tablet

Asked in chat. Below 900px a white gradient lay over the Homebldr hero picture. It is removed, so the picture shows in full colour as on desktop and phone.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0042 (Tier 2): Homebldr subtitle uses the same grey as the other case studies

Asked in chat. Homebldr subtitle: brown (neutral-1500) → neutral-850, as on Karpa, Instashowing, Bliv and BackOps (DC-0037). Safer Health keeps its light text on its dark background.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0043 (Tier 2): No "Section 05" label on Bliv integrations

Asked in chat. The label above the Bliv "Integrations" heading is hidden. It came from the original page content.

Files: overrides.css (DS and canvas).
Status: landed

## DC-0044 (Tier 2): "Our story" ring on phone and tablet, BackOps roof shown

Asked in comments on the website canvas, 2026-12-29. Below 900px "Our story" was a list of six cards → the six books sit around the heading as on desktop, and a tap shows that chapter below. The BackOps hero picture cut off the warehouse roof → roof and sky added above the picture (painted in from the picture itself), shown whole at every width. The hero video is unchanged.

Files: overrides.css, story-ring.js (new), site-assets/images/case-studies/backops/hero.webp, hero-800.webp (here and in the canvas); canvas Page-Company-320 and 768.
Developer: build the ring into StorySection below 900px; story-ring.js is a stand-in.
Status: landed

## DC-0045 (Tier 2): Phone fixes for logos, case study cards and testimonial order

Asked in chat, 2026-12-29, from video feedback. Below 768px: client logos two at a time → five, three in the first row. Case study cards stacked over each other, so most "View case study" buttons could not be tapped → the cards sit one under another, with no dimming. All widths: Matt Minkus's video moves between Anthony Cipperoni's and Scott Applebee's.

Files: overrides.css (DS and canvas).
Developer: build the phone logo grid and unstacked cards into the components; move Matt Minkus in the testimonial data so screen readers get the same order.
Status: landed

## DC-0046 (Tier 2): One row of logos, phone card stacking restored

Asked in chat, 2026-12-29. Replaces the logo and card parts of DC-0045. Below 768px: client logos 3 + 2 → one row of three. Case study cards stack again (with dimming); each card now rests only once its button is on screen (top: min(24px + 20px per card, 100svh - 696px)) with 120px before the next card, so every button and card can be tapped. The testimonial order is unchanged.

Files: overrides.css (DS and canvas).
Developer: assumes phone cards 680px tall; build into the card stack component. The stacking rules apply to screens up to 1000px tall.
Status: landed

## DC-0047 (Tier 2): Homepage "Learn more" and Healthtech glow

Asked in chat, 2026-12-29, from video feedback. "Learn more" under Healthtech, Proptech and Edtech jumped to "Featured in" → opens the matching industry page (all widths). Below 1024px the green Healthtech glow stayed invisible → shown, as on desktop.

Files: overrides.css, learn-links.js (new) (DS and canvas); canvas Page-Landing-1440, 768, 320.
Developer: set each section's link in the component; learn-links.js is a stand-in. Proptech and Edtech glows have the same phone fault and are unchanged.
Status: landed

## DC-0048 (Tier 2): Healthtech platform tabs on phones slide, as in the reference recording

Asked in chat, 2026-12-29. Below 768px the tabs were tied to page scroll, so a tap stepped through the tabs in between → tap or ‹ › arrows only; the card content slides sideways straight away, the page does not move, and the arrows wrap round. No scroll pinning on phones. Tablet and desktop unchanged.

Files: overrides.css unchanged for this entry; healthtech-tabs.js (new) (DS and canvas); canvas Page-Healthtech-320.
Developer: build into the component; healthtech-tabs.js is a stand-in that copies the built card.
Status: landed

## DC-0049 (Tier 2): Shorter About Us hero

Asked in chat, 2026-12-29, from video feedback. The hero was 1080px at every width, so "Who we are" needed more than one scroll → about one screen: 660 to 720px below 1024px, 760 to 820px above. The sand is faded out at the new bottom edge, so less of it shows.

Files: overrides.css (DS and canvas).
Developer: set the height in the hero component and fade the sand canvas at the same height.
Status: landed

## DC-0050 (Tier 2): About Us hero keeps the full sand animation

Asked in chat, 2026-12-29. Replaces DC-0049, which cut the sand off at the new bottom edge. Hero 1080px → 880px at every width; flag and sand moved up 130px into the space under the title; the sand fades out naturally behind "Who we are", as before.

Files: overrides.css (DS and canvas).
Developer: set the height and the flag and sand position in the hero component.
Status: landed

## DC-0051 (Tier 2): About Us sand ends above "Who we are"; three logos on tablet

Asked in chat, 2026-12-29.
- Removes the transparent "Who we are" background added in DC-0049/0050, which showed a black band behind the buttons.
- Sand circle flattened to 75% height and faded out before the hero ends, so text sits on plain white. Flag and sand moved up 168px (was 130px).
- Client logos: one row of three now applies up to 1023px (was phones only).

Files: overrides.css (DS and canvas).
Developer: set the sand height and fade in the hero component; show three logos below 1024px.
Status: landed
