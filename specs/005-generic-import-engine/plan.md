---
review: draft # draft | eng-reviewed | design-reviewed
---

# Plan: Generic import wizard

## Approach

Replace the users-only modal with one route-level wizard whose step is derived from the server's import status. All per-kind knowledge comes from the API (`importFields`), plus a small config entry on the web for copy and the template. The preview is a server-paged table of the API's rows; edits and deletes are mutations; progress is read on demand (a Refresh button and a fresh read whenever a page opens), not polled. The existing shared UI is reused, so there is no new dependency.

## Alternatives Considered

| Option                                                     | Why not chosen                                                                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Keep the modal and add server calls                        | The design is a full page with room for a wide table, and a modal cannot be deep-linked or resumed by URL. |
| Keep browser-side validation and add a server check on top | Two sources of truth for row status; re-upload problem remains.                                            |
| Wizard state in React state or Redux                       | Lost on reload; the API's status is already the source of truth.                                           |
| Per-kind wizard components                                 | Defeats the goal; every role would need UI work.                                                           |
| A grid library or react-spreadsheet-import                 | Not needed (shared TanStack table exists) or unmaintained. See the brief.                                  |

## Architecture / Data Model Notes

- `useWizardImport()` is the spine: it reads `?import=<id>` and falls back to `fetchActiveImport` (no arguments), with no polling: the checking and importing screens and the detail page have a Refresh button (`useRefreshImport` refetches `FetchImport`), and reopening a page runs the query again (`cache-and-network`). A pure `stepForStatus(status)` maps it to a screen and is unit-tested.
- Preview data: `useImportRows(importId, bucket)` returns the same `fetchPage(params: CrudPageParams)` shape that `useImports` uses, over `FetchImportRows($importId, $filters)` and the API's pagination fields (`allData`, `count`, `totalPages`), with `fetchPolicy: 'cache-and-network'`; after `updateImportRow`, `removeImportRows` and `validateImport`, refetch the active import (counts) and the current bucket's rows.
- Inline edit state is local to the row until Update; Apollo cache is the display source after.
- `returnTo` is accepted only if it starts with `/` and not `//`.
- Silent errors: mutations use `context: { silentErrors: true }` as the current import hooks do, and show errors inline.
- Routes: `imports/new/:kind` does not clash with `imports/:id` (different segment count).
- Playwright specs mock GraphQL per the e2e rule (`mockGraphql`, `callsTo`); no real backend, no dev server unless the user approves.

## Risks & Mitigations

| Risk                                                                                | Likelihood | Mitigation                                                                                                           |
| ----------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------- |
| API contract changes while the web is being built                                   | Medium     | Build against the committed `schema.graphql` of the API branch; regenerate per API PR                                |
| Stale numbers on the checking and importing screens (no polling)                    | Low        | Refresh button, wording that says so, a fresh read whenever a page opens; e2e "only when Refresh is pressed"         |
| Large tables slow (50 rows per page only)                                           | Low        | Server paging; no client-side full load                                                                              |
| Stale counts after an edit                                                          | Medium     | Refetch counts in every mutation's `onCompleted`; test AC7, AC8                                                      |
| Shared `TanStackTable` may not support editable cells or per-bucket columns cleanly | Medium     | Spike in Setup; fall back to a thin wrapper that renders cells with inputs, still using its selection and pagination |
| Design tokens differ from screenshots                                               | Low        | Follow the SaaS Temp design system and tokens, not pixels                                                            |

## Review Sign-off

| Review        | Reviewer        | Verdict                                                                                   | Date       | Notes                                                                   |
| ------------- | --------------- | ----------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| Eng review    | plan-eng-review | CLEAR (PLAN) with the API spec's 10 decisions; web: resume model, FAILED screen, counters | 2026-11-28 | see `saas-api/specs/001-generic-import-engine/plan.md` Eng Review Notes |
| Design review |                 |                                                                                           |            | pending: compare with the six screens using `browse`                    |

## Dependencies & Sequencing

1. Needs the API spec's commit groups A to C for real data; slices 1 and 2 can be built against mocked GraphQL before that.
2. Slices: (1) route, kind config, data layer, Upload and Map; (2) Validating step with Refresh; (3) Preview read-only (chips, tabs, table); (4) inline fix, delete, confirm, Start; (5) Importing, Cancel, detail page states; (6) cleanup: delete the dialog and browser validation, e2e hardening.
3. Blocks nothing else; later roles add a config entry.

## Open Questions

- [x] Test runner: none exists; decided 2026-11-28: no new dependency, checks move into mocked Playwright specs.
- [x] `shared/ui/table` renders inputs inside cells and takes a per-view column set; no wrapper needed. Cell inputs keep their text in their own state and the typed values live in a ref, so typing does not rebuild the columns.
- [x] Resolved: the Map step reads headers from the import's `csvHeaders` (returned by `createImport` and `fetchImport`); `previewImportFile` is not used by the wizard.

## Baseline

n/a, new behaviour. Before coding, record `npm run lint` and `npm run typecheck`. There is no existing imports e2e spec to baseline (`e2e/specs` has admin, auth, dashboard, onboarding, settings and shell only).

| What               | Method (repeatable)                 | Before                                                                                                          | Date       |
| ------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------- |
| Lint and typecheck | `npm run lint && npm run typecheck` | typecheck clean; lint 0 errors, 4 warnings (`OtpForm`, `VerifyCodeDialog`, `AuthHeroPanel` x2, none in imports) | 2026-11-28 |

## Release Gate

| Gate                                                                                 | Status  | Evidence                                                                                                                  | Date       |
| ------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------- | ---------- |
| All Acceptance Criteria met                                                          | pending |                                                                                                                           |            |
| No regression; every Must Not Change item unchanged                                  | pending |                                                                                                                           |            |
| Deep regression pass clean (browser pass against the six screens)                    | pending |                                                                                                                           |            |
| No secrets, keys, or credentials in the diff                                         | pending |                                                                                                                           |            |
| (UI) Accessibility scan clean at 390 px and 1280 px                                  | pending |                                                                                                                           |            |
| (UI) Mobile network check: no hidden or oversized assets load                        | pending |                                                                                                                           |            |
| (UI) Overlays and scroll lock clean after repeated open/close (confirm dialog)       | pending |                                                                                                                           |            |
| A new kind runs with only a config entry (AC14)                                      | pending |                                                                                                                           |            |
| No automatic requests: `FetchImport` runs only on a user action or when a page opens | passed  | live pass 2026-11-28: 0 GraphQL requests in 8 s on the checking screen with no clicks; e2e "only when Refresh is pressed" | 2026-11-28 |

## Requirement Traceability

| AC        | Test                                                                                                                     | Status  |
| --------- | ------------------------------------------------------------------------------------------------------------------------ | ------- |
| 1-4       | `e2e/specs/imports/upload-map.spec.ts`                                                                                   | pending |
| 5, 6      | `e2e/specs/imports/preview.spec.ts`                                                                                      | pending |
| 7, 8      | `e2e/specs/imports/fix-and-delete.spec.ts`                                                                               | pending |
| 9, 10, 11 | `e2e/specs/imports/start-and-cancel.spec.ts`                                                                             | pending |
| 12-14     | `e2e/specs/imports/resume.spec.ts` (reload, mismatched role, abandoned import from yesterday, FAILED shows errorMessage) | pending |
| 15        | `e2e/specs/imports/resume.spec.ts` (Discard, `returnTo`)                                                                 | pending |
| 16        | `e2e/specs/imports/second-kind.spec.ts`: a second kind config renders the wizard                                         | pending |
| 17        | accessibility scan in the Release Gate                                                                                   | pending |
| 18        | new `e2e/specs/imports/detail.spec.ts` (no imports e2e exists today)                                                     | pending |
| 19        | `e2e/specs/imports/preview.spec.ts` (select-all covers the page; selection clears on chip, page or data change)          | pending |
| 20        | `e2e/specs/imports/fix-and-delete.spec.ts` (a `blank` error renders italic "Missing"; nothing computed in the browser)   | pending |
| 21        | `e2e/specs/imports/start-and-cancel.spec.ts` (reduced-motion media emulation shows the static illustration)              | pending |

## Delivery Log

(append dated entries here as evidence lands)

### 2026-11-28 - web slices built (not yet run in a browser)

Commits on `feature/generic-import-engine`: data layer, kind config and hooks; the full-page wizard (route `imports/new/:kind`, Upload, Map, Validating, Preview with chips, banner, inline fix, delete and confirm, Importing, Failed, in-progress prompt) with the old dialog and browser parse deleted; detail page and list statuses with a Continue link; mocked Playwright specs (20, listed with `playwright test --list`, never run).

Verified: `npm run typecheck` clean; `npm run lint` 0 errors and the same 4 baseline warnings; `prettier --check` clean on `app` and `e2e`; every file under 300 lines.

Not verified (needs the user's approval to run the app): the 20 Playwright specs have not run, so selectors, the Dropdown option interaction and the multipart mock (added to `mockGraphql`: a file upload's `operations` field) are untested; the browser pass against the six screens, accessibility at 390 and 1280 px, reduced motion and overlay cleanup are not done.

Deviations from the plan: the old dialog was deleted with the wizard (the API dropped `importUsers` and `skippedRows`); rows load with `useQuery` and `refetch`, not `fetchPage`; `FetchImportKind` replaces a separate fields query; the detail page keeps a "Download skipped rows" button in place of the skipped-rows table.

Not covered by e2e yet: AC16 (a second kind needs an app-side config), a poll that fails then recovers, two tabs, session expiry mid-import, the `returnTo` sanitiser.

### 2026-11-28 - mocked specs and a live pass against the real API

Mocked Playwright: all 20 import specs pass (`VITE_APP_API_URL` must be set for the dev server; a fresh checkout has no `.env`). Running the whole mocked suite gave 181 passed and 6 failed; the 6 are the `onboarding-steps.spec.ts` "unknown step" cases, outside this change. A baseline run of that file on the spec commit was inconclusive, so it is not confirmed pre-existing.

Live pass (gstack `browse`, Chromium, 1280 and 390 px) with this branch's API, Sidekiq and the Vite dev server, against a separate database holding the real dev database's super admin (the dev database itself was not touched). Walked: upload refusing a non-CSV and a header-only file with the API's message; Map columns auto-matched from the API's aliases; Validating; Preview with all four buckets and the "Same email as row 2" repeat; Already exist view with Matches and Delete all; Need fixing view with inline inputs; fixing two rows (counts moved live); delete a selected row; confirm "Import 6, skip 1?"; the import ran in Sidekiq and 6 users were created with 6 invitation emails delivered; detail page Completed with the skipped-rows download; cancel of a queued import (Cancelled, "Rows already saved were kept"); the in-progress prompt for another role and Discard; the Imports list statuses; no console errors after the first Vite dependency optimisation; no GraphQL traffic after leaving the wizard.

Found and fixed: the active chip showed two checks; an emptied filter left the user on a disabled chip with no way out (it now clears itself); the upload wording read "Upload file Drop a CSV file here or browse"; the skipped-rows download was blocked by CORS (API: `fix(imports): allow the frontend origin to download the skipped rows csv`).

Not covered live: a failing poll, two tabs, session expiry mid-import, a second kind, a 50,000 row file, reduced motion, and the accessibility scan. Screenshots: `/home/imran/STA/sina/import-live-test-screenshots/`.

### 2026-11-28 - polling removed (product decision)

The wizard and the detail page no longer poll. The checking and importing screens have a Refresh button, as does the detail page while an import is checking, queued or running; the wording says the import continues in the background and the user can leave and come back. `useRefreshImport` refetches `FetchImport`; a reopened page reads the import afresh. Removed: `IMPORT_POLL_INTERVAL_MS`, `isPolledStatus` (now `isRunningStatus`, used only to show the Refresh notice), the poll error banner.

Verified: 24 mocked Playwright specs pass (the start-to-detail spec now presses Refresh; new specs for Refresh on checking, importing and the detail page). Live, against the real API: 0 GraphQL requests in 8 s on the checking screen with no clicks; Refresh showed 8,500, 13,000 and 17,000 of 49,999 rows checked, and 2,000, 4,500, 7,000 and 9,500 of 10,000 imported; leaving the page and coming back resumed the same import at the newer count; Refresh on a finished import opened its detail page.

2026-11-29 follows the API review of PR 2 (see the API plan): `errorsCsvUrl` is now a signed storage link (valid 5 minutes) that is null until the API has written the skipped-rows file. `SkippedRowsDownload` shows a "being prepared" note with a Refresh button while a finished import has skipped rows but no link, then a Download button; a click fetches the import again for a fresh link and follows it (the link downloads, the page stays). The fetch with the Authorization header, the `errors.csv` path check and the CORS dependency are gone. New Playwright case in `detail.spec.ts` (preparing, then a download named `people-errors.csv`); the 25 import specs pass. Not run live: a real storage link (the API change was verified by specs only).

2026-11-29 (PR 1 comparison): PR 1 listed the skipped rows on the import's last page; PR 3's detail page only offered the CSV. The detail page of a finished import with skipped rows now shows a "Skipped rows" section: the shared CRUD table (10 per page, `paramPrefix` skipped, URL page state) fed by `allImportRows(filters: { skipped: true })`, with the row number, the kind's title and preview fields and the API's `reason`, and the "Download skipped rows" CSV button kept above it (with the "being prepared" note and Refresh until the file exists). New files: `SkippedRowsTable.tsx`, `hooks/useSkippedRows.ts`, `model/skippedColumns.tsx`. Two Playwright cases added (table with reasons and paging; no table when nothing was skipped); the 27 import specs pass. Needs the API commit `feat(imports): list the rows a finished import skipped, with the reason for each`.

2026-11-29 review round on `01ebe3f` (`external_docs/.../pr-7-generic-import-wizard/review.md`) and a full live pass (numbered screenshots, API and worker logs). Fixed: (A) a cancelled import's detail summary showed Skipped from `failedCount`, which leaves out the rows it never reached; it now asks `allImportRows(skipped: true)` for the count (`useSkippedRowCount`); (B) the detail progress bar divided by every row in the file; it now counts rows checked out of all rows while validating and rows saved out of `toImportCount` while importing (`importProgress`). Also found live: an import cancelled before anything was written (Start over) showed an empty "Skipped rows" section with "being prepared" for ever; the section (`SkippedRowsSection`) now shows for a cancelled import only when it has rows to list. New Playwright cases: cancelled summary count, running progress label, no section for a cancelled import with no rows; 29 import specs pass. Spec status moved to `human-review` (only the approver sets `done`).

2026-11-29 live QA follow-ups (API commit `fix(imports): clear repeated existing rows at once, ...`): the detail summary and the list use `failedCount` again, because the API now counts the rows a cancel never reached in it (the extra count query in the summary card is gone); `SkippedRowsSection` asks whether any rows are left before it shows the table or the "being prepared" note, and says "The skipped rows of this import are no longer kept." when the API has none (expired, or removed by a cancel during the check); "Started at" shows only once the import itself began. Playwright: 31 import specs pass.

2026-12-02 API PR 3 review (branch `feature/import-review-fixes`): `importKind(id)` replaces `importKind(kind)` and carries `status`, `csvHeaders` and `suggestedMapping`; the upload page no longer asks for it (the 5 MB limit is `MAX_UPLOAD_BYTES`, the API still enforces it), the mapping and review screens ask once with the import's id, and `autoMatchColumns` is gone (`choiceFromSuggestion` turns the API's suggestion into column positions). `importRows` is `allImportRows`. The old "Permission denied" screen on the upload page is gone with the call: a person who may not import sees the API's FORBIDDEN message when uploading.

2026-12-02 (same branch): the skipped rows table is gone. The detail page of a finished import shows the summary and, when rows were skipped, only a download of the skipped rows file (`SkippedRowsSection` and `SkippedRowsDownload`); the table, `useSkippedRows`, `useSkippedRowCount`, `skippedColumns` and the `reason` field are deleted, with the API's `allImportRows(filters: { skipped })`. The API deletes an import's rows once the file is written, so the file is the only copy: a recent import (under 15 minutes, `ERRORS_FILE_PREPARING_MS`) with no link yet says the file is being prepared, an older one says the rows are no longer kept (the API keeps the file 30 days).
