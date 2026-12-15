---
review: draft
---

# Plan: Colour palette

## Approach

One deterministic script (kept outside the repo) read every CSS token, resolved light and dark values, and rewrote the code in a single pass so a freshly written name is never renamed again:

1. Delete unused declarations (usage scan covers `--color-*`, `--border-color-*`, `--fill-*`, aliases through other tokens, and a loose-name grep safety check).
2. Rename tokens and classes (`bg-site-brand` → `bg-primary`, `text-high` → `text-fg-default`, `border-low` → `border-subtle`, `var(--gray-50)` → palette name) with one combined regex.
3. Replace colour literals in CSS and TSX class strings with `var(--color-…)`; alpha 0 becomes `transparent`.
4. Generate `palette.css` from the colours that remain.

Palette names: family from hue and chroma (`neutral` when chroma is low), step from lightness (`round((100 − L*) × 10)` to the nearest 5, +1 on collision), hand-named anchors for `primary`, `success`, `warning`, `danger`, `info` and the client brands.

## Alternatives Considered

| Option                                       | Why not chosen                                                              |
| -------------------------------------------- | --------------------------------------------------------------------------- |
| Rename only the legacy aliases               | The user chose a full rename                                                |
| Hand-pick about 30 palette colours           | Changes the look of marketing pages; needs design sign-off colour by colour |
| Keep both `--color-site-*` and palette names | Two names for one colour is the problem being fixed                         |

## Verification

- Before/after full-page screenshots (light and dark) at 1440 wide: every marketing page is pixel-identical except the testimonial marquee phase and the `/design-system` page.
- Audit re-run: 0 same-hex duplicate groups, 3 inline values left (non-CSS uses).
- `npm run typecheck`, `npm run lint`, prettier, production build, Playwright.
