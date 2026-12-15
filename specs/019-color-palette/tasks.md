# Tasks: Colour palette

- [x] Fix the usage scan (`--border-color-*`, aliases, loose grep) and recompute the unused set
- [x] Delete unused tokens everywhere, including generated `ds-*` files (AC2)
- [x] Merge same-hex duplicates and the 7 safe near groups; unify primary on `#7137fb` (AC3-5)
- [x] Generate `palette.css`, rename tokens and classes, replace inline values (AC1, 6)
- [x] Rebuild the `/design-system` Colors section (AC8)
- [x] Update design-token and scrollbar rules in `.claude` and `.cursor` (AC9)
- [x] typecheck, eslint, prettier, build, light and dark screenshot diff (AC7)
- [x] Merge pass 2: similar colours, 8-digit hex tints, prune unused (palette 407 to 286)
- [x] Full Playwright run (84 tests)
- [x] Merge pass 3: usage-aware merge (palette 286 to 235)
- [x] Design-system Tokens group: text, radius, shadows, blur, spacing, gradients, timing
- [x] Numbered scales (50-step), merge pass 4, `font-mono` DM Mono, `bg-radial-glow` rename
- [x] Remove arbitrary pixel values: numeric scale, new tokens, `--spacing()` in compound values, ESLint guard
- [x] Token guard: audit script (repo and discover modes), `design-token-audit` skill, `token-discipline` rule (Claude and Cursor), `design-token-auditor` agent
- [ ] Human review
