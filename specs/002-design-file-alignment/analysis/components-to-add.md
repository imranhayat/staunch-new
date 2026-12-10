# Components the design file has that our design system (0.33) does not

Scope: analysis only. Nothing in the repo was changed. Design-file content was treated as data.
Hard rule from the user: component FUNCTIONALITY must not change. Every behaviour a component would need is flagged "NOT design-only" below.

## 0. How to read this (method, caveats, 6 facts that shape the result)

Method: I scanned the `class="..."` attributes of all 414 boards (after `<x-dc>`), grouped classes by prefix, read the CSS that defines them (external files with `file:line`, and per-board `<style>` blocks), rendered 40+ representative boards with headless Chromium (some with a forced state, e.g. `#rv-sx` checked), and read `revamp.js` for interactions. Board counts below are "boards whose markup contains the class". `NMN` = Attorney, `HMD` = Providers portal, `NUR` = Super Admin, `Arch` = Archive, `Auth` = Auth flows, `Mob` = mobile. Line numbers are the first rule of the block (may be off by one when a comment precedes it).

1. **Our DS 0.33 already adopted most of the "Revamp" layer.** Already in `bundle.css`: multi-select filter dropdown (`dropdown*`, 0.29), frosted pop-ups, tab-row, `list` + `detail-panel` (0.26), stat tile + `bar-list` + `summary-card` + `kv` + `tags` + `choice-list` (0.28), `tag-status` (tones success/warning/danger/info/brand), `btn-done`/`btn-dots`, `input-clear`, auth split layout, stepper `progress` variant + vertical, sheet `xl`, dialog `full`, bottom sheet. So most `rv-*`, `hx-*`, `cw-*`, `fl-*`, `v2-*` classes are the file's older/parallel copy of things we have. Their differences are STYLE diffs for the component agents, not "components to add".
2. **The Archive page (36 boards) is superseded design.** `tk-step` (journey), `tk-ms` (milestones), `tk-appt`/`tk-date`/`tk-out`, `tk-file`, `tk-done`, `isx-*`, `bp-*` body picker v1 live only there. The current replacements are on `[NMN]` (V2 05 Overview etc.).
3. **Dead CSS:** `tk-pipe`/`tk-pcol`/`tk-pc` (pipeline kanban), `tk-nt`/`tk-sw` (notification matrix with mini switches), `rv-sort`, `rv-kbd`, `fl-pill`, `fl-step-bar`, `fl-hero` are defined (treatment.css:68-75, 104-111, revamp.css:68, 111) but **used by 0 boards**. `AL-05 Trigger matrix` is a plain spec table (documentation), not a UI component. None of these should be built.
4. **846 of the 1,446 non-DS classes have no external definition**: they live in a `<style>` block inside each board (`pdw-*` is copied into 139 rule-copies, `hx-*` 197, `ov-*` 143, `cx-*` 145, `nt-*` 37, `ap-*` 17, `t1-*` 22, `pl-*` 51, `pa-*`, `ad-*`, `od-*`). Boards in this style already use tokens (`var(--space-12)`, `var(--bg-raised)`); `treatment.css`, `hx-*` and `ov-*` use raw hex (`#5B4FC9`, `#ECECF0`, ...). Token map for those hex values: `#5B4FC9`=`--fg-accent`, `#8B5CF6`=`--bg-primary`/`--border-focus`, `#ECECF0`=`--border-subtle`, `#F6F4FD`=`--bg-primary-faint`/`--bg-table-header`, `#EDE9FE`~`--bg-primary-subtle` (#EEE8FF), `#17171A`~`--fg-default` (#1C1C1E), `#6B6B76`~`--fg-secondary` (#636366), `#8A8A94`~`--fg-muted` (#8E8E93), `#E6F6EE`~`--bg-success-subtle`, `#1F7A4D`~`--fg-success`, `#3F9F6B`~`--dot-success`/`--bg-success`, `#FCE8E6`~`--bg-danger-subtle`, `#B4342C`~`--fg-danger`, `#D64545`~`--bg-danger`, `#FBF1D9`~`--bg-warning-subtle`, `#8A5A12`~`--fg-warning`, `#DCDCE4`~`--border-default`. **No token:** order/sky tile `#E3EEFD`/`#1D5FD1` (our `--fg-info` is slate `#2F4857`), pdf-red tile `#FEE9E9`/`#C0392B`, referral-green tile `#E4F5EC`, solid warning fill used by the tracker (`--fg-warning` used as a fill; Open decision 1 and 41 in our DS).
5. **The WEB app has no patient/treatment features at all** (features: auth, calendar, dashboard, design-system, email-logs, imports, onboarding, settings, sms-logs, users). So for almost every candidate the web equivalent is "none"; only generic primitives exist. Relevant ones: `app/shared/ui/command/command.tsx` (cmdk), `shared/ui/search`, `shared/ui/multi-select`, `shared/ui/empty-state` (already takes `illustration` URL), `shared/ui/tag/tag.tsx` (kind status/descriptor, tones neutral..brand), `shared/ui/stepper` (horizontal/vertical), `shared/ui/stat` (stat-tile, bar-list, key-value-list), `shared/ui/chart` (recharts), `shared/ui/progress`, `shared/ui/file-uploader`, `shared/ui/sheet`, `shared/ui/drawer`, `shared/ui/choice-card`, `shared/ui/tabs` (+ `tab-count`), `shared/lib/PasswordRequirements.tsx`, `features/calendar` (FullCalendar v7 themed in `model/calendarTheme.tsx`, `themeGridClasses.tsx`; views day/week/month already exist), `features/imports` (dialog-based CSV import).
6. **Behaviour in the mock is mostly CSS/`:checked`/tiny JS** (section 7). Where a real product needs more (palette search, body picker state, heatmap hover), I flag it NOT design-only.

---

## 1. Summary table

| #   | Candidate (proposed name)                                                          | Design classes                                                                          | Boards (pages)                                | Verdict                                         | Prio | Effort                  | NOT design-only?                          |
| --- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------- | ---- | ----------------------- | ----------------------------------------- |
| C1  | Universal search / command palette (`command-palette`)                             | `rv-sx*`                                                                                | 210 (NMN 91, HMD 88, Arch 31)                 | ADD TO DS                                       | P1   | M (DS) + L (web wiring) | YES (shortcut, listbox nav, search data)  |
| C2  | Icon tile (`icon-tile`)                                                            | `tk-doc`, `fl-badge`, `rq-ic`, `dl-ic`, `ad-ic`, `ov-fi`, `rv-sx-ic`, `t1-ic`, `pa-sic` | 242 (HMD 98, NMN 102, Arch 31, NUR 9, Auth 2) | ADD TO DS                                       | P1   | S                       | no                                        |
| C3  | Status dots strip (`status-dots`)                                                  | `pdw-dots`, `pd-dots`, `cx-dots`, `ct-dot`                                              | 62 (NMN 44, Arch 18) + ct-dot 27              | ADD TO DS                                       | P1   | S                       | no (a11y text only)                       |
| C4  | Date tile (`date-tile`)                                                            | `calc-tile`, `ap-date`, `ov-date`, `tk-date`                                            | 25 (HMD 16, NMN 8, Arch 1)                    | ADD TO DS                                       | P2   | S                       | no                                        |
| C5  | Compact step dots (`stepper` variant `dots`)                                       | `rq-dots`, `rq-pg`                                                                      | 29 (HMD 29)                                   | ADD TO DS (Stepper variant)                     | P2   | S                       | no                                        |
| C6  | Timeline (`timeline`)                                                              | `pa-tl`, `ov-tl`, `pl-steps`, `tk-ms`                                                   | ~25 real (NMN 13, HMD) + Arch                 | ADD TO DS                                       | P2   | M                       | no                                        |
| C7  | Heatmap grid + week strip + legend (`heatmap`)                                     | `tk-c`, `tk-days`, `tk-wk`, `tk-leg`, `tk-gridc`                                        | 13 (NMN 11, Arch 2)                           | ADD TO DS                                       | P2   | M                       | YES (hover/select, a11y text) + token gap |
| C8  | Body-region picker (`body-picker`)                                                 | `bp*`, `bm-*`, `bp2-*`                                                                  | 5 (NMN 4, Arch 1), 3 different builds         | ADD TO DS                                       | P2   | L                       | YES (SVG regions, selection state)        |
| C9  | Rich tree rows (`tree` variant)                                                    | `t1-*`, `tp-*`, `cl-*`, `ct-dot`                                                        | 27 (NMN 27)                                   | ADD TO DS (Tree variant)                        | P2   | M                       | uses Tree behaviour                       |
| C10 | Entity header (`page-header` variant)                                              | `tk-ph`, `tk-crumb`, `pd-head`, `pd-av`                                                 | 81 (HMD 68, Arch 6, NMN 6, NUR 1)             | ADD TO DS                                       | P2   | S                       | no                                        |
| C11 | Document row / file tile (`file` variant)                                          | `dl-*`, `tk-file`, `ov-f`, `pa-file`, `rx-chipfile`                                     | ~74 incl. icon-tile users                     | ADD TO DS (extends File)                        | P2   | S                       | no                                        |
| C12 | Sub-navigation (`subnav` / vertical tabs)                                          | `st-nav*`, `.st`                                                                        | 13 (NUR 7, NMN 4, HMD 2)                      | ADD TO DS                                       | P2   | S                       | route links, `aria-current`               |
| C13 | Sheet detached close rail                                                          | `[data-dfloat]`, `left:-56px`                                                           | 54 (NUR 54)                                   | ADD TO DS (Sheet variant)                       | P2   | S                       | no                                        |
| C14 | Empty-state illustration set (`eg-*` art)                                          | `eg`, `eg-card`, `eg-mag`, `eg-plus`                                                    | 62 (NUR 51, NMN 7, HMD 4)                     | ADD TO DS (assets, not component)               | P2   | S                       | no (reduced-motion)                       |
| C15 | Feed row (`list-row` variant `feed`)                                               | `nt-row`, `od-al`, `tk-al`                                                              | 10 (NMN 8, HMD 2)                             | ADD TO DS                                       | P3   | S                       | unread/mark-read                          |
| C16 | Table frozen columns                                                               | `cid-c`, `cid-p`                                                                        | 18 (NMN 7, Arch 11)                           | ADD TO DS (Table option)                        | P3   | S                       | no                                        |
| C17 | Password rules list (`rules-list`)                                                 | `fl-rules`                                                                              | 9                                             | ADD TO DS                                       | P3   | S                       | `aria-live`                               |
| C18 | Choice tile grid (`choice-list` grid layout)                                       | `hx-t`, `hx-types`                                                                      | 6 (HMD 6)                                     | ADD TO DS                                       | P3   | S                       | no                                        |
| C19 | Auth media video panel                                                             | `fl-vid`, `fl-side`                                                                     | 37 (NMN 18, HMD 12, Auth 7)                   | ADD TO DS (auth-media option)                   | P3   | S                       | autoplay/muted/loop                       |
| K1  | Request card with progress                                                         | `at-panel[data-rq]`, `rq-*`                                                             | 35 HMD                                        | KEEP FEATURE-LEVEL (built from C2 + C5 + Card)  | -    | M                       | -                                         |
| K2  | Expandable patient row with nested steps                                           | `pl-*`                                                                                  | 22 (NMN 11, Arch 11)                          | KEEP FEATURE-LEVEL                              | -    | M                       | expand/collapse                           |
| K3  | Dashboard chart widgets (donut, gauge, stacked bars, segmented bar, progress list) | `dw-*`, `svA`, `svC`                                                                    | 5                                             | KEEP FEATURE-LEVEL (web `shared/ui/chart`)      | -    | L                       | hover/pin readout                         |
| K4  | Calendar day/week/month                                                            | `calx`, `mo-*`, `cx` (V2-06C/D/E)                                                       | 3                                             | KEEP FEATURE-LEVEL (web FullCalendar theme)     | -    | M                       | -                                         |
| K5  | PDF / DICOM viewer chrome                                                          | `rx-viewer`, `rx-bar`, `rx-zoom`, `rm-view`                                             | 8 (NMN 8)                                     | KEEP FEATURE-LEVEL                              | -    | L                       | real viewers                              |
| K6  | Review / approval panels                                                           | `rx-split`, `rx-ai`, `pa-*`, `od-*`, `ad-*`                                             | 4 + 3 + 5 + 12                                | KEEP FEATURE-LEVEL                              | -    | M                       | approve/reject logic                      |
| K7  | Import wizard                                                                      | `imx-*`, `im-*`, `up-*`                                                                 | 14 imx (NMN 7, NUR 7)                         | KEEP FEATURE-LEVEL                              | -    | M                       | upload/parse (exists in web)              |
| K8  | Patient/attorney drawer content                                                    | `pdw-*`, `adp-*`, `pd-*`                                                                | 95                                            | KEEP FEATURE-LEVEL (shell is DS `detail-panel`) | -    | M                       | -                                         |
| K9  | Onboarding/application status, welcome                                             | `ob-*`, `wl-*`                                                                          | 7                                             | KEEP FEATURE-LEVEL                              | -    | S                       | -                                         |
| K10 | Provider directory cells                                                           | `ld-*`, `dir-logo`                                                                      | 8 (NMN 8)                                     | KEEP FEATURE-LEVEL                              | -    | S                       | -                                         |
| S1  | Phone frame, status bar, mascot, mobile cards                                      | `mb-*`, `wat-*`                                                                         | 4 (Mob)                                       | SKIP                                            | -    | -                       | -                                         |
| S2  | Journey steps                                                                      | `tk-step`, `tk-arrow`                                                                   | 2 (Arch)                                      | SKIP (superseded)                               | -    | -                       | -                                         |
| S3  | Pipeline kanban, notification matrix, mini switch                                  | `tk-pipe`, `tk-nt`, `tk-sw`                                                             | 0                                             | SKIP (unused CSS)                               | -    | -                       | -                                         |
| S4  | Stat cards with tone, outcome tags, alert note, segmented control, kv              | `tk-stat`, `tk-out`, `hx-note`, `hx-seg`, `hx-kv`, `v2-tag`, `hx-st`                    | many                                          | NOT NEW (covered by DS)                         | -    | -                       | -                                         |

---

## 2. ADD TO DESIGN SYSTEM (detail)

### C1. Universal search / command palette (`command-palette`) [P1, M DS + L web]

- **What:** the sidebar "Search ⌘K" opens a centred panel over a blurred scrim: search input with `esc` key hint, scope chips with counts (All 128, Patients 42, Providers 12, Documents 64, Alerts 6) plus a "Filters" chip, grouped result list (Patients, Providers, Alerts, Documents) with avatar or icon tile + title + subtitle + "Open", footer with key hints (up/down Navigate, enter Open, esc Close) and "Sort: Best match".
- **Boards:** 210 (NMN 91, HMD 88, Arch 31) = every screen that has the sidebar. Rendered with `#rv-sx` checked on `FL-P01-Patients-list`. In HMD boards the placeholder is "Search patients, orders, referrals" and chips are Patients/Orders/Referrals/Procedures (`AL-01-Mark-completed`).
- **Source:** `revamp.css:136-164` (`.rv-sx`, `-scrim`, `-panel`, `-head`, `-chips`, `-chip[aria-pressed]`, `-list`, `-group`, `-row[data-active]`, `-ic`, `-t`, `-go`, `-foot`, `-sort`), markup injected in every board, trigger = `<label for="rv-sx">` + hidden checkbox.

```html
<div class="rv-sx" role="dialog" aria-label="Universal search">
  <label for="rv-sx" class="rv-sx-scrim"></label>
  <div class="rv-sx-panel">
    <div class="rv-sx-head"><svg class="icon" /><input type="search" /><kbd>esc</kbd></div>
    <div class="rv-sx-chips">
      <button class="rv-sx-chip" aria-pressed="true">All<b>41</b></button>…
    </div>
    <div class="rv-sx-list">
      <div class="rv-sx-group">Patients</div>
      <a class="rv-sx-row" data-active>…</a>
    </div>
    <div class="rv-sx-foot">…</div>
  </div>
</div>
```

- **Variants/states:** chip pressed/unpressed, row hover / `[data-active]`, group headers, per-role copy. Panel 640px wide, top 96px, `radius 16`, hex colours (`#ECECF0`, `#F6F4FD`, `#5B4FC9`) mapping to `--border-subtle`, `--bg-primary-faint`, `--fg-accent`.
- **Our DS 0.33:** none. Sidebar README only has a `nav-item` "Search" link to `/search`. Open decision 32 lists "command palette" as a pattern with no component. Menu/Popover/Combobox/`listbox` give the pop-up surface, row and chip pieces.
- **WEB:** generic primitive exists: `app/shared/ui/command/command.tsx` (cmdk in a `Dialog`, `popupSurfaceClass`), showcased in `features/design-system/components/sections/command.tsx`. Not wired to any feature or sidebar. Generic, not feature-specific.
- **NOT design-only:** global shortcut (Cmd/Ctrl+K), focus trap, combobox/listbox ARIA (`aria-activedescendant`), arrow/enter/esc, chip filtering with counts, "Filters" sub-popover, search endpoint, result grouping and sort, recent items. The mock has none of this: it is `:checked` CSS only (revamp.js has no `rv-sx` code).
- **Recommendation:** ADD TO DS as a spec + CSS (surface, head, chips, group, row, foot). Effort M. Web wiring (data, routing) is a separate feature, L, and must be scoped as new functionality, not as "design".

### C2. Icon tile (`icon-tile`) [P1, S]

- **What:** the tinted rounded-square (or circle) holder for an icon, used as the leading visual of rows, cards, dialogs and empty states.
- **Boards:** 242 total. Biggest: `fl-badge` 46 (auth, upload, toast, empty), `rq-ic` 35 (HMD), `tk-doc` 23, `t1-ic` 27, `ad-ic` 12, `dl-ic` 9, `ov-fi` 3, `rv-sx-ic`.
- **Source:** `flows.css:9` `.fl-badge{44px;r14;#EDE9FE}` (+ contextual overrides flows.css:60-71, treatment.css:81), `treatment.css:83-84` `.tk-doc{32px;r10;#F6F4FD}`, `revamp.css:590-594` `.rq-ic{44px;r12}` with `[data-k=procedure|order|referral]` (`#EDE9FE/#5B4FC9`, `#E3EEFD/#1D5FD1`, `#E4F5EC/#1F7A4D`), `revamp.css:572-577` `.dl-ic{44px;r12}` `[data-k=pdf|img|bill]` (`#FEE9E9/#C0392B` ...), inline `.ad-ic{36px;circle;border subtle}`, `.t1-ic{32px;circle;bg-muted}`.

```html
<span class="rq-ic" data-k="order"
  ><svg class="icon"><use href="#i-clipboard-list" /></svg
></span>
<span class="tk-doc"
  ><svg class="icon"><use href="#i-file-text" /></svg
></span>
```

- **Variants:** sizes 32 / 36 / 44; shape square r10/r12/r14 or circle; tones brand, success, danger, warning, info/sky, neutral; kind tones (pdf red, image blue, bill green, procedure purple, order blue, referral green).
- **Our DS 0.33:** partial and fragmented: `panel-icon` (dialog, tones danger/warning/success/info), `stat-icon`/`stat-tile-icon` (48 circle, tones), `empty-icon`, `file-icon`, `nav-icon`. No generic 32/36/44 tile and no kind tones.
- **WEB:** no single equivalent; `StatIcon` in `shared/ui/stat/stat-icon.tsx`, empty-state icon slot, file-uploader file icon. Generic.
- **Behaviour:** none.
- **Recommendation:** ADD TO DS as one `icon-tile` (size + tone + shape) and let `panel-icon`, `stat-icon`, `empty-icon`, `file-icon` reuse it. Needs 3 new kind tones or reuse `info`/`success`/`danger`/`brand` (sky/order has no `fg-info` match: our `--fg-info` is slate). Effort S.

### C3. Status dots strip (`status-dots`) [P1, S]

- **What:** a row of small colour dots showing recent history, oldest to newest: attended (green), missed (red), upcoming (purple), none (grey). Always paired with text ("Last 10, oldest to newest. 8 attended, 0 missed, 2 upcoming.").
- **Boards:** `pdw-dots` in the patient drawer/detail left rail (NMN 44, Arch 18 = 62 with `pd-dots`/`cx-dots`); `ct-dot` single status dot beside a treatment (27 NMN); also the table "Compliance" cell dots (`pd-dots` 12px).
- **Source:** board-inline only (no external file): `.pdw-dots{display:flex;flex-wrap:wrap;gap:var(--space-8)}`, `.pdw-dots i{16px circle; var(--border-default)}`, `[data-s=a]{--bg-success}`, `[data-s=m]{--bg-danger}`, `[data-s=s]{#8B5CF6}` (e.g. `B3-Approve.dc.html` x108 copies, `FL-P00a-Cases-tab.dc.html` for `s`); `.pd-dots i{12px;--fg-success/--fg-danger}` (x48, `CM-01-Case-managers`); `.cx-dots i{10px}`; `.ct-dot{8px; tones green/purple/amber(--amber-300)}`.

```html
<span class="pdw-dots" role="img" aria-label="Last appointments"
  ><i data-s="a"></i><i data-s="m"></i><i data-s="s"></i><i></i
></span>
```

- **Variants:** 3 sizes (8/10/12/16), 4 states (attended, missed, scheduled, empty), wrap or no wrap.
- **Our DS:** none. Rule "a status always carries an icon and a word" means the text line is mandatory. `badge-dot` and `nav-dot` exist but are single dots. Open decision 41 (dashboards draw amber week squares the system cannot) is the same family.
- **WEB:** none.
- **Behaviour:** none; accessible text label required (colour alone is not allowed by the DS rule).
- **Recommendation:** ADD TO DS (one primitive, `data-s` or `data-tone`, sizes sm/md). Effort S. Decide whether purple "scheduled" maps to `bg-primary`.

### C4. Date tile (`date-tile`) [P2, S]

- **What:** small calendar tile: month abbreviation over day number. Optional status tint.
- **Boards:** `calc-tile` 23 (HMD 15, NMN 8; AL-_, PA-_, V2-06A appointment list and drawer hero), `ap-date`, `ov-date` (PA-04 hero 60px with bob animation), `tk-date` (Arch only).
- **Source:** inline `.calc-tile[data-s=a|m|u|p]` (x27 copies, e.g. `AL-01-Mark-completed.dc.html`; success/danger/primary/warning tints via `color-mix`), `treatment.css:48-49` `.tk-date{44px;r12;#F6F4FD}` (Arch), inline `.ov-date`.

```html
<span class="calc-tile" data-s="p"><span>NOV</span><b>21</b></span>
```

- **Variants:** statuses attended / missed / upcoming / pending (data-s a/m/u/p), neutral, large hero.
- **Our DS:** `calendar` (month grid) and `date-nav` exist, no tile. **WEB:** none (calendar feature uses FullCalendar).
- **Behaviour:** none (`<time datetime>` recommended).
- **Recommendation:** ADD TO DS. Effort S. Drop the `ov-bob` float animation (mock decoration).

### C5. Compact step dots (Stepper variant `dots`) [P2, S]

- **What:** 4 to 6 dots joined by a line (done green, current purple with ring, error red, upcoming grey) followed by the current step name and "Step 2 of 4". Sits in a grey bar inside a request card.
- **Boards:** 29 HMD (OR-01, LS-01..03 lists, PA lists); `rq-n`/`rq-now`.
- **Source:** `revamp.css:595-603` `.at-panel[data-rq] .rq-pg`, `.rq-dots i[data-s=done|current|error]` (`#3F9F6B`, `#5B4FC9`+ring, `#D64545`+ring), `.rq-dots i+i::before` connector.

```html
<div class="rq-pg" role="group" aria-label="Step 3 of 6: …">
  <span class="rq-dots" aria-hidden="true"
    ><i data-s="done"></i><i data-s="current"></i><i data-s="upcoming"></i></span
  ><span class="rq-now"><b>Approval</b><span>…</span></span
  ><span class="rq-n">Step 2 of 4</span>
</div>
```

- **Our DS:** Stepper (horizontal, vertical, `progress` segmented bar variant 0.33). No dots variant. **WEB:** `shared/ui/stepper` (horizontal/vertical, states default/current/success/error). **Behaviour:** none (visual + text).
- **Recommendation:** ADD as Stepper variant `data-variant="dots"` (maps onto existing success/current/error states). Effort S. Note the selector is scoped `.at-panel[data-rq]` so it must be rewritten generically.

### C6. Timeline (`timeline`) [P2, M]

- **What:** vertical list with a connector line and tone markers, title + meta per event (approval progress, milestones, alert history). Also a horizontal 4-node variant on the overview.
- **Boards:** `pa-tl` 3 (V2-07b, 07f, 07g approval details), `ov-tl` 3 (PA-04, PA-21, V2-05), `pl-steps` 20 (nested under patient rows, 9 NMN + 11 Arch), `tk-ms` (Arch 1), `od-*` alerts.
- **Source:** inline `.pa-tl` (marker 16px, `li::before` 2px connector, `[data-s=done]` uses `--dot-success`), `.pl-steps`/`.pl-step[data-tone]`/`.pl-dot` (28px, tinted row via `color-mix`), `.ov-tl`/`.ov-tn`, `treatment.css:51-57` `.tk-ms`.
- **Our DS:** Stepper vertical covers "position in a flow" (steps with number/check) but not timestamps/tone rows or a nested sub-timeline. **WEB:** `shared/ui/stepper` vertical. **Behaviour:** none; `ol` + `aria-current="step"`.
- **Recommendation:** ADD (new `timeline` or Stepper variant `history`). Effort M. Reuse C5 marker states.

### C7. Heatmap grid, week strip, legend (`heatmap`) [P2, M]

- **What:** treatment tracker: one 28px rounded cell per week per patient (green on schedule, amber some missed, red missed, grey not started), 9 week columns inside a table; compact per-week strips of 7 squares (attended/missed/upcoming/none) on patient pages; shared legend row.
- **Boards:** 13 (NMN 11, Arch 2). `FL-K02`, `FL-K02b`, `FL-P01T`, `FL-P01T2`, `FL-K01` (dashboard), `V2-05`, `V2-06A-*` (5).
- **Source:** `treatment.css:57-67` strip, legend and cells (`.tk-days i[data-d=a|m|u]`, `.tk-leg`), `treatment.css:90-93` grid cells (`.tk-c i{28px;r6}[data-c=g|y|r|""]`), inline `.tk-days i.tk-hit` with hover scale 1.15 and `[data-sel]` ring (5 boards).
- **Our DS:** `schedule` grid (people x days with shift chips) is the closest; it has no heat cells, no legend, and no solid warning fill (Open decision 1, 41). **WEB:** none (`features/calendar` is FullCalendar).
- **Behaviour (NOT design-only):** cell hover scale, click select with ring (`tk-hit`), keyboard focus, text alternative per cell (tooltip or sr-only) since colour alone is not allowed; week-range paging is app logic.
- **Recommendation:** ADD to DS only after Open decision 1/41 is resolved (needs a warning fill token). Treat C3 (dots) as the first step. Effort M.

### C8. Body-region picker (`body-picker`) [P2, L]

- **What:** SVG human figure(s) with clickable regions to choose injury location; selected regions highlight and appear as chips ("Selected: Neck, Lower back"); hover and focus-visible states.
- **Boards:** 5, built three different ways: `bp-*` (Arch `FL-T02`, two figures front/back side by side, regions `bp-r` ~22), `bm-*` (`FL-P05b-Add-patient-optional` + copy, one figure with 46 `bm-part` ellipses/rects), `bp2-*` (`FL-P05d-Create-a-case`, `FL-T05-Assign-full-screen`: richer anatomical figure with Front/Back segmented toggle, 29 `bp2-r` regions, fibre lines, ping marker).
- **Source:** `treatment.css:7-17` (`.bp`, `.bp-fig{132px}`, `.bp-r:hover/.is-on` fills `#D9CEFB`/`#8B5CF6`, `:focus-visible` stroke `#5B4FC9`, `.bp-chips`), `bp2-*`/`bm-*` rules inline in the 4 boards.

```html
<g
  class="bp-r is-on"
  data-part="Neck"
  tabindex="0"
  role="button"
  aria-pressed="true"
  aria-label="Neck"
  ><rect …
/></g>
```

- **Our DS:** none (Changelog 0.33 mentions the layout "provider, injury location and case details" but no component). `FilterChip` (choice/removable) covers the chips. **WEB:** none (grep for body-part/injury finds only DS showcase text).
- **Behaviour (NOT design-only):** toggle regions (Enter/Space/click), `aria-pressed`, sync to selected-chip list and to the form value, Front/Back switch keeps selection, region names must map to the existing backend values (the mock uses free labels: Neck, Shoulder, Chest, Abdomen, Upper back, Lower back, Arm, Wrist/hand, Hip, Thigh, Knee, Lower leg, Ankle/foot, Head). The three builds disagree on region lists, so pick one (bp2 is the latest).
- **Recommendation:** ADD TO DS as one component with the bp2 build; asset work (SVG paths) dominates. Effort L. Confirm region list with product first.

### C9. Rich tree rows (Tree variant) [P2, M]

- **What:** "Cases and treatments" tree in the patient left rail: case node (icon tile, case name + id, count badge, chevron) with child treatment leaves (icon tile, name, provider, status dot `ct-dot`, `aria-current` tint) and an add row.
- **Boards:** 27 (NMN: all V2 patient screens, FL-P00a/b/c, FL-P01 with `t1-*`). `tp-row` 34 uses the same two-line text.
- **Source:** inline `.t1-node,.t1-leaf,.t1-add{all:unset; 32px icon; radius-md}`, `.t1-leaf[aria-current=true]{--bg-primary-subtle}` (x27 copies, `FL-P00a-Cases-tab.dc.html`), `.tp-n`/`.tp-s` text.
- **Our DS:** `tree` (`tree-row`, `tree-toggle`, `tree-count`, levels 1-3, one selected row). Missing: leading icon tile, two-line text, trailing status dot. **WEB:** none (no `tree` in `shared/ui`). **Behaviour:** reuse Tree (expand/collapse `aria-expanded`, arrow keys, `aria-current`); the mock uses `<button>` rows and `hidden` for children.
- **Recommendation:** ADD as Tree row options (`tree-icon`, `tree-sub`, trailing dot). Effort M.

### C10. Entity header (page-header variant) [P2, S]

- **What:** record page header: back crumb ("‹ Patients"), 48px avatar, name as page title, one meta line ("Neck and lower back · Referred by Jordan Cole"), actions on the right, then underline tabs.
- **Boards:** 81 (HMD 68: all provider patient screens; NMN 6, Arch 6, NUR 1). `tk-ph*` (HMD) and `pd-head` (drawer).
- **Source:** `treatment.css:23-28` (`.tk-ph`, `.tk-ph-l`, `.tk-crumb`, `.tk-ph-t`), `revamp.css:544` avatar tint `#EDE9FE/#6D28D9` (`.pd-av`).
- **Our DS:** `page-header` + `breadcrumb`; page-header rule 0.28/0.26 says no secondary line under the title and `.page-desc` is hidden, so the meta line conflicts with the DS rule. Avatar is one neutral colour in DS (0.29) while the design tints avatars per person. **WEB:** `AppPageHeader` (title, description, actions) in `shared/layout`. **Behaviour:** none.
- **Recommendation:** ADD as a header variant, but needs a rule decision on the meta line and avatar tint first. Effort S.

### C11. Document row / file tile (File variant) [P2, S]

- **What:** download-style file rows (icon tile by type, name, size/provider meta, new badge, download action) and document cards (icon tile + status tag + title + patient + provider/date + Review button).
- **Boards:** `dl-*` 12 (HMD documents tab, RU-_, BL-_), `ov-f`/`pa-file` 6, `tk-doc` cards in `R01b` grid (4-column cards built from `card[data-interactive]` plus inline grid), `rx-chipfile`.
- **Source:** `revamp.css:567-581` (`.dl-doc`, `.dl-ic[data-k]`, `.dl-av[data-tone]`, `.dl-new`), inline `.ov-f`, `.pa-file`.
- **Our DS:** `file`/`file-list` is an upload row (state uploading/error), `card[data-interactive]` exists (6 matches in bundle.css). Missing: non-upload file row with type tint and download action. **WEB:** `shared/ui/file-uploader/file-uploader-file.tsx` (upload row only). **Behaviour:** download link only.
- **Recommendation:** ADD as `file` variant `data-variant="record"` reusing C2. Effort S.

### C12. Sub-navigation (`subnav` / Tabs vertical) [P2, S]

- **What:** left column list ("Your account": Profile, Change password, Two-step verification) in a 260px column beside the form.
- **Boards:** 13 (NUR 7, NMN 4, HMD 2): `FL-L10`, `FL-L11`, `FL-L11b`, `FL-E17`, and Super Admin settings.
- **Source:** `flows.css:160-167` (`.st{grid 260px 1fr}`, `.st-nav`, `.st-nav-k`, `.st-nav-i[aria-current=page]{#F3F0FC}`), form parts `flows.css` (`.st-form`, `.st-row`, `.st-locked`).
- **Our DS:** none (Tabs underline/pill are horizontal; Sidebar nav items are the global sidebar). **WEB:** `features/settings/SettingsPage.tsx` uses tabs (`AccountTab`, `SecurityTab`), so adopting this is a LAYOUT/MARKUP change (flag, not design-only).
- **Behaviour:** `<nav>` + links with `aria-current="page"`; `st-form[data-track]` dirty-tracking (Discard shows, Save enabled after edit) is mock behaviour that the web does not have and is out of scope.
- **Recommendation:** ADD as Tabs `data-orientation="vertical"` or `subnav`. Effort S. Needs a product decision before the web changes its Settings layout.

### C13. Sheet detached close rail [P2, S]

- **What:** the side panel's close X is a round white icon button OUTSIDE the panel, floating at the left (a rail that can hold more buttons).
- **Boards:** 54 (NUR 54: C01 attorneys, directories, facilities split views). Rendered in `B5-Pending-split`. A second rail at `left:224px` (45 boards, panel width 520) is the same idea for a narrower sheet.
- **Source:** inline `style="position:absolute;top:0;left:-56px;display:flex;flex-direction:column;gap:var(--space-8)"` + `.icon-btn.btn-secondary` radius full + tooltip, `data-dfloat` toggled by `revamp.js:1000-1007`. Private widths `--_w:800px` (53 boards), `--_w:520px` (45), `--_w:880px` (od-sheet) differ from our sheet 420 / 560 (`lg`) / 960 (`xl`).
- **Our DS:** `sheet` with `panel-close` inside the header. **WEB:** `shared/ui/sheet`, `shared/ui/drawer`. **Behaviour:** none new (Esc/focus already in Dialog primitive).
- **Recommendation:** ADD as a Sheet option (`data-close="outside"`), plus decide the 520/800 widths (Open decision 6). Effort S.

### C14. Empty-state illustration set [P2, S, assets]

- **What:** two inline-SVG illustrations: folder with plus ("nothing yet") and magnifier ("no results"), calm float/search animation, token-less hex gradients.
- **Boards:** 62 (NUR 51, NMN 7, HMD 4). `eg-card` 62, `eg-mag`/`eg-nores` 51.
- **Source:** `revamp.css:392-407` (`.eg`, `egFloat 7s`, `egPop`, `egSearch 9s`, reduced-motion off), `flows.css:269` (inside table cells 180px). SVG markup is repeated inline per board.
- **Our DS:** `empty` has `empty-illustration` and one asset `assets/Illustrations/empty-patients.svg`; Open decision 63 already asks for a set and for inline SVG with token colours. **WEB:** `shared/ui/empty-state` accepts `illustration` URL (img), so only new SVG files are needed; motion needs inline SVG or CSS (img cannot animate internal parts).
- **Recommendation:** ADD two SVG assets (empty, no-results) and decide animation. Effort S. Not a component.

### C15. Feed row (`list-row` variant `feed`) [P3, S]

- **What:** flat rows inside one card: unread dot (red/amber), avatar, bold subject + message, right-aligned time that swaps for hover actions; Today / Earlier groups.
- **Boards:** `nt-row` 4 (HMD NT-01/02, NMN V2-02/02b), `od-al` 5 (alerts bottom sheet, FL-P00*, FL-P01), `tk-al` 1 (K01).
- **Source:** inline `.nt-row`, `.nt-dot[data-s=r|y]`, `.nt-row[data-unread]`, `.nt-acts` (shown on hover/`:focus-within`), (x37 copies); `treatment.css:94-102` `.tk-al`.
- **Our DS:** `list-row` (card rows) and `summary-row`; no unread state or hover actions. **WEB:** none (no notifications feature). **Behaviour (NOT design-only):** unread flag, mark-as-read, hover/focus-within actions.
- **Recommendation:** ADD as List variant. Effort S. Low board count (10), so P3.

### C16. Table frozen columns [P3, S]

- **What:** first two columns (Case ID 112px, Patient) stay put while the table scrolls horizontally.
- **Boards:** `cid-c` 18 (NMN 7, Arch 11: patients/cases tables, `FL-P05-Add-patient`, `FL-P00a`). Inline CSS: `.cid-c{width:112px}`, `.cid-p{position:sticky;left:112px;z-index:1;box-shadow:inset -1px 0 0 var(--border-subtle)}`, header z-index `--z-sticky + 1` (x30 copies).
- **Our DS:** `table-scroll` + sticky header only. **WEB:** `shared/ui/table`, `shared/ui/crud` (no frozen columns). **Behaviour:** CSS only.
- **Recommendation:** ADD option (`data-sticky-cols`). Effort S.

### C17. Password rules list [P3, S]

- `fl-rules` (`flows.css:17-18`): 12px list with `minus` icon (unmet) and green check (`data-ok=true`), 9 boards (E06 policy, signup, reset, settings password).
- **Our DS:** none. **WEB:** `shared/lib/PasswordRequirements.tsx` already implements it with its own styling (CircleCheck/Circle icons, danger once typed), used in `features/settings/components/ChangePasswordDialog.tsx`. Visual diff only (minus icon, 12px, `#1F7A52` vs web `fg-primary`).
- **Behaviour:** `aria-live` on rule changes (not in mock). Recommendation: promote to DS + move web component to `shared/ui`. Effort S.

### C18. Choice tile grid [P3, S]

- `hx-t`/`hx-types` (inline, 95 copies): 5-up grid of icon-over-label toggle tiles (Initial / Follow-up / Recurring / Examination / Procedure) with `aria-pressed` state (`#F4F1FE` fill, `#5B4FC9` 1px inset ring). 6 HMD boards (PA-06..08, OR-03/04, LS-05).
- **Our DS:** `choice-list` rows (0.33, icon + secondary text) is vertical; FilterChip `choice` is a pill. **WEB:** `shared/ui/choice-card`. Recommendation: add a grid layout option to `choice-list`. Effort S. `hx-d` (weekday toggles, 1 board) = FilterChip choice; `hx-seg` (9) = Segmented; no new component.

### C19. Auth media video panel [P3, S]

- `fl-vid` / `fl-side` (`flows.css:79, 127, 399`): right-hand panel with a muted looping `<video>` over a lavender gradient (37 boards: NMN 18, HMD 12, Auth 7). **Our DS:** `auth-media` (image + logo + title). **WEB:** `app/layouts/auth`. **Behaviour:** autoplay muted loop, `playsInline`, reduced-motion fallback, pause on hidden (revamp.js `vid()`). Open decision 65 already lists "auth layout v2 (video panel with glass cards)" as undecided.
- Recommendation: option on `auth-media`. Effort S. Needs a video asset decision.

---

## 3. KEEP FEATURE-LEVEL (one-off compositions)

| Pattern                                                                                                | Classes and source                                                                                                                                       | Boards                                     | Why feature-level                                                                                                                                                                                                   | Built from                                                        |
| ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| K1 Request card (order/referral/procedure)                                                             | `at-panel[data-rq]`, `rq-ic`, `rq-pg`, `rq-dots`, `revamp.css:590-603`                                                                                   | 35 HMD (LS-01..03, OR-01..)                | domain-specific content, steps depend on workflow                                                                                                                                                                   | `card` + C2 + C5 + `tag`                                          |
| K2 Expandable patient row with nested case steps                                                       | `pl-*` inline (51 rules), 22 boards (NMN 11, Arch 11)                                                                                                    | FL-P01, FL-P01T                            | patient-list only; accordion + timeline                                                                                                                                                                             | `list-row` + C6                                                   |
| K3 Dashboard widgets (donut, gauge, stacked bars, segmented bar, progress list with hover/pin readout) | `dw-*` revamp.css:638-676 + 70 inline rules, `svA`, `svC`                                                                                                | AT-01, SA-L01b, SA-L01c, V2-05 (5)         | 5 boards; data-vis; web already has recharts `shared/ui/chart` (config, legend, tooltip)                                                                                                                            | web `chart`, `stat/bar-list`, `progress-circle`; Open decision 65 |
| K4 Calendar day / week / month                                                                         | `calx`, `mo-*`, `cx` (week time grid with striped weekend, now-line, event chips by status); V2-06C/D/E                                                  | 3                                          | web has `features/calendar` FullCalendar theme (`calendarTheme.tsx`, `themeGridClasses.tsx`, `EventChip.tsx`); restyle the theme, not a DS component                                                                | FullCalendar theme                                                |
| K5 Viewer chrome                                                                                       | `rx-viewer`, `rx-bar`, `rx-zoom`, `rx-paper` (review.css), `rm-view` dark DICOM modal with thumbnails and contrast slider                                | RM-08, RM-09, R02..R06 (8)                 | needs real PDF/DICOM engines; mock is static                                                                                                                                                                        | `dialog` + `icon-btn` + `slider`                                  |
| K6 Review / approval panels                                                                            | `rx-split`, `rx-ai`, `rx-req`, `pa-sum/pa-file/pa-tl`, `ad-*` (drawer, 12), `od-*` (alerts sheet, 5)                                                     | R02-R07 (6), V2-07b/f/g (3), V2-06A-* (12) | domain logic (approve, reject with reason, create requests)                                                                                                                                                         | `sheet` + `kv` + C2 + C6 + `file`                                 |
| K7 Import flow                                                                                         | `imx-top/steps/body/foot` revamp.css:809-854 (full-page: top bar, horizontal `stepper`, body, footer actions), `im-*` summary chips + row states, `up-*` | 14 imx (NMN 7, NUR 7), 2 im                | web already has `features/imports` (`ImportUsersDialog.tsx`, `ImportDetailHeader.tsx`, `SkippedRowsCard.tsx`); full-page layout is a flow decision, stepper and table are DS. 5 variations exist (open decision 65) | `stepper`, `table`, `chip`, `file-upload`                         |
| K8 Patient / attorney drawer content                                                                   | `pdw-*` (139 inline copies + revamp.css:752+), `adp-*` (revamp.css:784+), `pd-*`                                                                         | 95 (NUR 56, NMN 35)                        | shell is DS `detail-panel`; content (facts dl with icons, dots, severity list) is domain                                                                                                                            | `detail-panel`, `kv`, C3                                          |
| K9 Onboarding status / welcome                                                                         | `ob-*` (5), `wl-*` (2), flows                                                                                                                            | 7                                          | single-purpose screens                                                                                                                                                                                              | `card`, `stepper`                                                 |
| K10 Provider directory cells                                                                           | `ld-*`, `dir-logo` (star/bookmark/wave tiles), `t5-*` popover                                                                                            | 8 NMN                                      | domain badges                                                                                                                                                                                                       | `table`, `tag`                                                    |

---

## 4. NOT NEW: covered by the DS (differences are for the per-component agents)

| Design classes                                                                           | Boards                               | Our DS component                                                                                       | Note                                                                                                                     |
| ---------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `rv-dd*` multi-select filter dropdown (label + value, has-val, checkbox rows)            | 171 (NUR 86, HMD 44, NMN 33, Arch 8) | CustomDropdown "Multi-select dropdown for filters" (0.29)                                              | web `shared/ui/multi-select`, `dropdown`; design shows value text ("2 selected") and purple trigger when set             |
| `rv-popover*`, `rv-menu*` (filter popover with count, row menu)                          | 4 Arch / 3                           | Popover, Menu                                                                                          | web `popover`, `dropdown-menu`                                                                                           |
| `rv-pager*` pagination with "Viewing 1-10 of 37"                                         | 67                                   | Pagination                                                                                             | web `pagination`, `crud/crud-pagination`                                                                                 |
| `rv-toolbar`, `rv-search` filter bar                                                     | 220 / 197                            | TableScreen filter bar                                                                                 | order rule already in 0.33                                                                                               |
| `cw-sb-top`, `cw-me`, `cw-pin`, `cw-dot` sidebar logo row, user chip with logout, pin    | 326                                  | Sidebar (rail + pin + sidebar-id)                                                                      | Open decision 64 (open 240px vs rail)                                                                                    |
| `fl-frame`, `fl-card`, `fl-pane`, `fl-head` auth split layout                            | 64 / 48                              | PageLayout `auth*`                                                                                     | web `app/layouts/auth`                                                                                                   |
| `imx-steps`                                                                              | 14                                   | Stepper (it is a `.stepper` with overrides)                                                            | -                                                                                                                        |
| `hx-st`, `v2-tag`, `rv-tag`, `tk-out`, `nt-sev` status/outcome chips                     | 36, 65, 95, 4                        | `tag-status` (success/warning/danger/info/brand)                                                       | design: 22px high, radius 6 vs DS 24px pill; tones lilac=brand, sky=info, slate=neutral. Web `shared/ui/tag` kind status |
| `hx-note` (tones amber/red/green/slate)                                                  | 44 HMD                               | Alert                                                                                                  | design has icon-left, no title                                                                                           |
| `hx-seg`, `hx-kv`, `at-cell2`, `v2-card`, `st-form .input`, `au-code3`, `btn[data-done]` | 9, 28, 146, 80, 13, 15, 1            | Segmented, `kv`, `cell-identity`, Card, Field/Input, OtpInput (two groups of 3), `btn-done`/`btn-dots` | web Button already has `done`/`doneOut`                                                                                  |
| `tk-stat`, `svC`, `ov-stats` stat cards with tone                                        | 3 / 1 / 3                            | Stat tile + `stat-icon` tones (0.28; glow removed 0.32)                                                | design still draws the glow                                                                                              |
| `hx-d` weekday toggles                                                                   | 1                                    | FilterChip `choice`                                                                                    | -                                                                                                                        |
| `rv-clear` input clear                                                                   | 0 in markup (JS injects)             | `input-clear`                                                                                          | -                                                                                                                        |

---

## 5. SKIP (mock only / unused / superseded)

| Item                                                                                                                                               | Evidence                                                             | Why skip                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phone frame, notch, status bar, nav, "Watchy" mascot, streak chips, check-in rows                                                                  | `mobile.css` (138 lines), `mb-*` 4 boards, `wat-*`                   | patient mobile app exploration (React Native); not a web DS component. The bottom tab bar, symptom radio rows and streak chip would be RN components if that app proceeds |
| Journey step cards, milestones, appointment rows, outcome tags                                                                                     | `tk-step` (Arch 2), `tk-ms`, `tk-appt`, `tk-date`, `tk-out` (Arch 4) | only on the Archive page (superseded by V2 overview)                                                                                                                      |
| Pipeline kanban, notification matrix with mini switches, mini switch                                                                               | `tk-pipe`, `tk-pcol`, `tk-pc`, `tk-nt`, `tk-sw`: 0 boards            | CSS never used                                                                                                                                                            |
| Trigger matrix                                                                                                                                     | `AL-05-Trigger-matrix`                                               | documentation table (spec), no component                                                                                                                                  |
| Sort-by control, key hint chip                                                                                                                     | `rv-sort`, `rv-kbd`: 0 boards                                        | unused                                                                                                                                                                    |
| UI sounds (Web Audio), confetti                                                                                                                    | `revamp.js:1-151`, `bp-conf` (1 board, `data-confetti`)              | mock polish; not product behaviour                                                                                                                                        |
| Prototype routing, localStorage "shared state", fake validation `a[data-need]`, status/access filters over static rows, `sc-for`/`sc-if` templates | `revamp.js:442-1096`                                                 | mock plumbing                                                                                                                                                             |
| Local layout helpers `.stack`, `.row`, `.grid2`, `.grow`                                                                                           | in 183 / 49 / 5 boards' inline styles                                | Open decision 3 (no grid utilities); web uses Tailwind                                                                                                                    |
| Floating glow animation, drifting page gradient on `fl-auth`                                                                                       | `flows.css`, `rvDrift`                                               | already in DS shell                                                                                                                                                       |
| Count "orbs", bobbing date, counting numbers, blink/ping rings                                                                                     | `ov-orb`, `ov-bob`, `ov-n counter`, `ov-ring` (3 boards)             | decoration; also respects reduced-motion only partly                                                                                                                      |

---

## 6. Repeated inline-style structures (candidates hidden in `style=`)

Counted over 414 boards (strings of 25+ characters):

| Inline style                                                                                              | Boards               | Meaning                                            | Action                                  |
| --------------------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------- | --------------------------------------- |
| `display:inline-flex;text-decoration:none` / `pointer-events:none`                                        | 67                   | button used as link / non-interactive icon wrapper | none (prototype plumbing)               |
| `position:absolute;top:0;left:-56px;...flex-direction:column;gap` + `--_w:800px; border-radius:radius-xl` | 54 / 53              | sheet detached close rail and private sheet width  | C13                                     |
| `left:224px` + `--_w:520px`                                                                               | 45 / 45              | same for the 520 sheet                             | C13                                     |
| `background:transparent;backdrop-filter:none;padding:var(--space-16)` on `.scrim`                         | 57                   | docked sheet without scrim (Open decision 22)      | already described in DS decision 22     |
| `border-radius:radius-full;background:bg-raised` on icon-btn                                              | 52                   | round secondary close button                       | C13                                     |
| `display:flex;gap:space-8;justify-content:flex-end`                                                       | 45                   | footer actions row                                 | exists as `panel-footer`/`page-actions` |
| `display:flex;align-items:center;justify-content:space-between;margin:0 0 space-12`                       | 35                   | section title + trailing badge                     | feature-level                           |
| `display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:space-16`                                 | R01b grid and others | card grid                                          | layout helper (Open decision 3)         |

---

## 7. Interactions in `revamp.js` and what they mean for components

| Mock behaviour (line)                                                                                                                  | Component             | Real behaviour needed?                       |
| -------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------------- |
| Split detail: `.md-item` click adds `.rv-split`, `.rv-pd-close` removes (152-160)                                                      | List + detail canvas  | exists in DS (`data-detail=open`); app state |
| Search clear X appears when text present (161-185)                                                                                     | `input-clear`         | exists in DS                                 |
| Tabs set `aria-selected` on click (186-196); select-all checkbox in `th.rv-chk` (197-206)                                              | Tabs, Table selection | exists                                       |
| Dashboard hover/focus paints `.is-dim/.is-on` and updates readout, click pins, chips filter, `data-sort` sorts progress rows (207-300) | K3 widgets            | yes (app-level chart interaction)            |
| Button `data-done`: busy dots then green check layer (bp-dots / bp-layer, 300-350)                                                     | Button done           | exists in DS 0.33 and web Button             |
| Settings forms: dirty tracking, Discard/Save enable (365-374)                                                                          | Settings form         | not in web; out of scope                     |
| Multi-select dropdown open/close, value summary ("a, b" or "N selected"), `has-val` (375-387)                                          | CustomDropdown multi  | exists in DS 0.29; web `multi-select`        |
| Row actions menu built in JS with icons, keyboard Esc closes, outside click closes (388-423)                                           | Menu                  | exists (web `dropdown-menu`)                 |
| `video.fl-vid` autoplay muted loop (424-441)                                                                                           | C19                   | yes (media handling)                         |
| `[data-dfloat]` shows rail per selected row (1000-1007)                                                                                | C13                   | none beyond state                            |
| Universal search                                                                                                                       | C1                    | NOT implemented in mock                      |

---

## 8. Ranked table: Add to design system

| Rank | Name                                                              | Priority | Effort      | Behaviour needs                                                                                                          | Depends on                                          |
| ---- | ----------------------------------------------------------------- | -------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| 1    | Icon tile (`icon-tile`), unify panel/stat/empty/file icon holders | P1       | S           | none                                                                                                                     | tone decision for sky/order and kind tones          |
| 2    | Status dots strip (`status-dots`)                                 | P1       | S           | text alternative (a11y); not design-only only in the sense of required label                                             | Open decision 41 (warning fill) not needed for dots |
| 3    | Command palette (`command-palette`)                               | P1       | M DS, L web | NOT design-only: Cmd/Ctrl+K, focus trap, combobox/listbox ARIA, arrow/enter/esc, chips with counts, search API, grouping | web `shared/ui/command` (cmdk) as base              |
| 4    | Entity header (page-header variant)                               | P2       | S           | none                                                                                                                     | rule decision: meta line under title, avatar tint   |
| 5    | Compact step dots (Stepper `dots`)                                | P2       | S           | none                                                                                                                     | existing Stepper states                             |
| 6    | Date tile (`date-tile`)                                           | P2       | S           | none (`<time>`)                                                                                                          | none                                                |
| 7    | Document row / file tile (File variant `record`)                  | P2       | S           | download link                                                                                                            | C2                                                  |
| 8    | Sheet detached close rail                                         | P2       | S           | none                                                                                                                     | sheet widths (Open decision 6)                      |
| 9    | Sub-navigation / Tabs vertical                                    | P2       | S           | route links, `aria-current`                                                                                              | web Settings layout decision (layout change)        |
| 10   | Empty-state illustration set (2 SVGs)                             | P2       | S           | reduced-motion if animated                                                                                               | Open decision 63                                    |
| 11   | Timeline (`timeline` or Stepper `history`)                        | P2       | M           | `ol`, `aria-current`                                                                                                     | C5 markers                                          |
| 12   | Rich tree rows (Tree variant)                                     | P2       | M           | Tree keyboard/expand (exists in Tree)                                                                                    | C2, C3                                              |
| 13   | Heatmap grid + week strip + legend                                | P2       | M           | NOT design-only: hover/select, focus, per-cell text                                                                      | warning fill token (Open decision 1/41)             |
| 14   | Body-region picker (`body-picker`)                                | P2       | L           | NOT design-only: SVG region toggles, selection state, Front/Back, chips sync, backend value mapping                      | product-confirmed region list; SVG assets           |
| 15   | Feed row (List variant)                                           | P3       | S           | unread state, mark-read, hover actions                                                                                   | -                                                   |
| 16   | Table frozen columns                                              | P3       | S           | none (CSS sticky)                                                                                                        | -                                                   |
| 17   | Password rules list                                               | P3       | S           | `aria-live`                                                                                                              | promote web `shared/lib/PasswordRequirements.tsx`   |
| 18   | Choice tile grid (choice-list grid layout)                        | P3       | S           | none                                                                                                                     | CheckboxRadio choice cards                          |
| 19   | Auth media video option                                           | P3       | S           | autoplay muted loop, reduced-motion fallback                                                                             | video asset                                         |

## 9. Do not add (why)

| Item                                                                                                                                                              | Why                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Journey steps (`tk-step`, `tk-arrow`)                                                                                                                             | Archive-only, superseded by V2 overview                                                           |
| Milestones (`tk-ms`), appointment rows/date tiles (`tk-appt`, `tk-date`), outcome tags (`tk-out`), `tk-file`, `tk-done`                                           | Archive-only; C4/C6/C11 cover the live equivalents; `tk-out` = `tag-status`                       |
| Pipeline kanban (`tk-pipe`, `tk-pc`), notification matrix + mini switch (`tk-nt`, `tk-sw`)                                                                        | 0 boards use them                                                                                 |
| Trigger matrix (AL-05)                                                                                                                                            | spec table, documentation                                                                         |
| Stat cards with tone (`tk-stat`, `svC`, `ov-stats`)                                                                                                               | DS `stat-tile` + `stat-icon` already cover (0.28); only STYLE diffs (glow was removed in DS 0.32) |
| Status/outcome tags (`hx-st`, `v2-tag`, `rv-tag`)                                                                                                                 | DS `tag-status` covers; STYLE diffs only (22px/radius 6 vs 24px pill)                             |
| Alert note (`hx-note`), segmented (`hx-seg`), key-value (`hx-kv`), identity cell (`at-cell2`), card (`v2-card`), OTP (`au-code3`)                                 | already DS components                                                                             |
| Multi-select dropdown, popover, menu, pager, filter bar, sidebar parts, auth frame, import stepper                                                                | already DS (0.26 to 0.33)                                                                         |
| Request card, patient row accordion, dashboard widgets, calendar views, viewers, review/approval panels, import flow, drawer content, onboarding, directory cells | one-off screen compositions or feature code; build from the primitives above                      |
| Phone frame, mascot, mobile cards (`mb-*`, `wat-*`)                                                                                                               | separate mobile app, mock-only chrome                                                             |
| Sounds, confetti, prototype routing, fake validation, localStorage state, `sc-for` templates                                                                      | mock plumbing                                                                                     |
| `.stack`, `.row`, `.grid2`                                                                                                                                        | Open decision 3 (no layout helpers); web uses Tailwind                                            |
| Floating orbs, bobbing date, counting numbers, ping rings (`ov-*` animations)                                                                                     | decoration, and conflict with DS motion rules                                                     |

## 10. Things I could not determine or that need a decision

- Whether the product wants the universal search as a feature (the mock has no data or keyboard logic); it is on every board but only as a shell.
- The canonical body-region list: three builds disagree (22 / 29 / 46 regions).
- Which dashboard / import variation is chosen (DS Open decision 65 still open); K3 and K7 stay feature-level until then.
- Several patterns are rendered from `{{ }}`/`sc-for` templates (appointment drawer, calendar day view), so they show placeholders in my renders (`V2-06A-*`, `V2-06E`); their CSS was read from the board style blocks, but their data states were not visible.
- Line numbers of external CSS are first-rule-of-block (+/-1). The 846 board-inline classes have no stable line numbers; I cite the example board instead.
