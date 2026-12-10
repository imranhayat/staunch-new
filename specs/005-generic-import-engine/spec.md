---
spec_issue_number:
spec_issue_url:
status: human-review # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: imran
branch: feature/generic-import-engine
---

# Generic import wizard: one full page for every kind of import

Companion API spec: `saas-api/specs/001-generic-import-engine/` (the GraphQL contract lives there). Design brief: `/home/imran/STA/sina/IMPORT-REDESIGN-BRIEF.md`. The six design screens are the target look.

## Clarifications

### Session 2026-11-28

- Q1: Do unresolved rows block Start import? → A: No. Ready rows import; the rest are skipped and listed. The button and a confirm state the counts. The design's banner copy "Delete them to import the rest" becomes "They will be skipped. Delete them to clear this list."
- Q2: Duplicates: skip or update? → A: skip only. Rows that already exist show `Matches: <field>` and, when the API sends them, the existing values struck through under the new ones.
- Q3: Undo? → A: No.
- Q4: First role? → A: `users` (role from the page; first name, last name, email, phone optional), as today.
- Q5: Reusable? → A: Yes. A new kind needs one config entry and an entry button; no wizard change.
- Q7: Poll the API for progress? → A: No (decided 2026-11-28 by the product owner). The import runs in the background; the checking and importing screens and the detail page show the last numbers they read and have a Refresh button that asks again. The user can leave and come back: reopening the wizard or the detail page runs the query again. Wording says so ("You can leave this page and come back later. Refresh to see how many are imported.").
- Q6: New dependency for the grid? → A: No. Reuse the in-repo shared UI (the use-project-components rule): `table` (TanStack), `stepper`, `file-uploader`, `pagination`, `tag`, `progress`, `avatar` (coloured tones), `banner` (variants), `chip` (toggle filters), `checkbox`, `button`, `dropdown`, `dialog`, `empty-state`. A new shared component is asked about first.

## Blocking Questions

(none)

## Context

The users import is a modal dialog that parses and validates the whole file in the browser, then uploads a rebuilt CSV, so the server's column mapping is unused, "already exists" is unknown until after the import, and progress needs a page reload. The new design is a full page where the server judges every row (ready / already exists / needs fixing), the uploader fixes or removes rows in place, starts the import, and watches it progress with a Cancel button. It must serve every role later without new wizard code.

## Audience & Roles

| Role           | Where they meet this                                                               | Can they use it?                                                                                                                                                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Super admin    | Users page, Import CSV button, then `/imports/new/users?role=user&returnTo=/users` | Yes                                                                                                                                                                                                                                                  |
| Any other role | n/a                                                                                | No. The API refuses with `FORBIDDEN` (the wizard shows a permission-denied state); the route sits with the other imports routes, which are in `SuperAdminLayout` today and move to Module 1's `ImportsLayout` (task W6), taking the wizard with them |

## Current State

Verified 2026-11-28 on branch `update/csv-import` (f730821).

- `features/imports/components/ImportUsersDialog.tsx` (308 lines) holds the wizard, the file parse (`csv.ts`), the mapping (`mapping.ts` with `USER_IMPORT_FIELDS` and aliases), the browser checks (`rowChecks.ts`) and the rebuild-and-upload (`fileToUpload`).
- `ImportUsersButton` opens the dialog from `routes/users.tsx`.
- `useImportUsers` calls `importUsers(file, role)` only; `columnMapping` and `previewImportFile` are never used.
- `/imports` list and `/imports/:id` detail exist (`ImportsPage`, `ImportDetailPage`), with no polling.
- `shared/ui` has `Stepper`, `FileUploader`, `TanStackTable` (selection, loading, pagination), `Pagination`, `Tag`, `Progress`, `Checkbox`, `Dropdown`, `EmptyState`.

## Proposed Change

### Route and entry

`app/routes.ts`: add `route('imports/new/:kind', 'routes/import-new.tsx')` next to the existing `imports` routes (inside `SuperAdminLayout` today; Module 1 task W6 moves all imports URLs to `ImportsLayout` for attorneys and the wizard moves with them; who may import is decided by the API's policy check, not by the layout). `routes/import-new.tsx` sets title and renders `ImportWizardPage`. Query params: `role` (a typed upload parameter, sent as `createImport`'s `role` argument; Module 1 adds `directoryId` later), `returnTo` (where Discard, Cancel and "Back to list" go; must be a same-origin path, otherwise ignored). `ImportUsersButton` becomes a link to `/imports/new/users?role=<role>&returnTo=<current path>`; `ImportUsersDialog` is deleted in the last slice.

### Kind config (the only per-kind web code)

`features/imports/model/kinds.ts`:

```ts
export type ImportKindConfig = {
  kind: string; // ImportKindEnum value, e.g. 'USERS'
  title: string; // 'Import users'
  noun: { singular: string; plural: string }; // 'user' / 'users'
  template: { fileName: string; rows: string[][] };
  intro: string; // one sentence on the upload step
  howTo?: string[]; // the numbered steps in the upload card
  buildParameters: (search: URLSearchParams) => { role?: string }; // typed like the API's createImport input
};
export const IMPORT_KINDS: Record<string, ImportKindConfig>;
```

Fields, aliases, descriptions, required marks, preview columns and the match key come from the API (`importKind(id)`, asked only once there is an import, so the upload page makes no call), never from the web. The column suggested for each field is the API's `suggestedMapping`; the web does not match headers itself.

### Wizard (one page, three steps plus a progress screen)

The step is derived from the import's `status`. The wizard finds its import from `?import=<id>` in the URL (set right after `createImport`), falling back to `fetchActiveImport` (no arguments) when there is no id; refreshing or reopening the URL resumes it. If the found import's `kind` or `role` differ from the page, the wizard shows "You have an import in progress" with Continue (go to that import) and Discard (`cancelImport`) instead of the Upload step.

| Status                   | Screen                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| none                     | **Upload**: heading "Upload a CSV file"; drop zone (CSV icon, "Drop a CSV file here or browse", ".csv, up to N MB" with N from `importLimits(kind)`, "Upload file" button); a "How to import" card with the numbered steps from the kind config and "Download template"; checked before upload. Footer: Discard import, Continue. On Continue: `createImport` then Map                                                                                          |
| `UPLOADED`               | **Map columns**: a two-column list headed "{app} fields" and "File columns"; each row is the field label with a red asterisk (required) or muted "(optional)", an arrow, and a dropdown of the file's headers (from the import's `csvHeaders`), auto-matched using `importFields` aliases, "Don't import" for optional fields, one column per field; no description text under the label. Footer: Discard import, Start over, Continue (calls `validateImport`) |
| `VALIDATING`             | **Validating** (not in the design; reuses the Importing layout): "Checking {plural}", progress "N of M rows checked" (`validatedRows / totalRows`), Cancel and a **Refresh** button that runs `fetchImport` again. Nothing refreshes by itself: the work runs in the background, so the user can leave and come back (the page resumes from `?import=<id>` or `fetchActiveImport` and fetches the latest numbers)                                               |
| `NEEDS_REVIEW`           | **Preview** (below)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `PENDING`, `PROCESSING`  | **Importing**: stepper stays on step 3, no footer; a CSV-to-table illustration with moving dots (animated with the motion tokens `duration-*` and a reduced-motion fallback, a static row of dots), heading "Importing {plural}", a progress bar, "N of M" (`processedRows / toImportCount`) and a "Cancel import" text button and a **Refresh** button ("N of M imported"); no automatic updates                                                               |
| `COMPLETED`, `CANCELLED` | Navigate to `/imports/:id` (existing detail page, extended for these states)                                                                                                                                                                                                                                                                                                                                                                                    |
| `FAILED`                 | Show the import's `errorMessage` (for example too many rows or not UTF-8) with Start over; the id stays in the URL so the message survives a reload                                                                                                                                                                                                                                                                                                             |

Header: back arrow (to `returnTo`), title from config ("Import patients", "Import users"), stepper (Upload file, Map columns, Preview import; a finished step shows a green check). Footer: "Discard import" at the left (calls `cancelImport`, then `returnTo`); at the right "Start over" (Map and Preview only: `cancelImport` then a fresh upload) and the primary button: Continue (Upload, Map) or Start import (Preview).

### Preview step

- **Chips**: `N ready`, `N already exist`, `N need fixing`, from the import's counts, in that order. They are filters: with none active the table shows every row (the design's default), clicking a chip shows only that bucket (the active chip is outlined with a check), clicking it again clears the filter; a chip with zero rows is disabled. The "already exist" chip appears only when the API returns revealed duplicates (roles whose importer reveals matches, such as a super admin importing users); for other roles a duplicate arrives as a needs-fixing row with the API's generic "can't be used" message and no match details; a duplicate whose match details can no longer be found stays in the already-exists bucket with an empty Matches cell. When rows are selected, a red "Delete N rows" button appears at the right of the chip row.
- **Banner** (below the chips, one line, tinted by view): all rows: "38 of 43 rows are ready to import. 5 rows need attention: 3 already exist and 2 need fixing. They will be skipped." (all ready: "38 rows are ready to import."); already exist (amber, with a red "Delete all 3"): "3 rows match {plural} you already have. They will be skipped. Delete them to clear this list."; need fixing (red tint, with "Delete all 2"): "2 rows need fixing. Fix each value and update the row, or delete the rows. Rows left unfixed are skipped." The sentences about skipping are a deliberate difference from the design copy (decision: unresolved rows do not block the import).
- **Table** (shared `TanStackTable`, server-paged with the shared `Pagination` footer, 50 per page (the API caps a page at 100), horizontal scroll when narrow; the rows come from a `useQuery` of `FetchImportRows` that refetches after each edit, because the review must control refetching, which the CrudScreen `fetchPage` shape does not). Columns come from the API: the title column (`title`, shown with a coloured initials avatar and the kind's `titleLabel`, for example "Patient name"), then the kind's preview columns (`inPreview`).
  - _All rows view_: select-all checkbox (indeterminate when partial), row checkbox, title, preview columns, Status. Status is a green "Ready" tag, an amber "Already exists" tag, or the red error text with an error icon (for example "Email is missing"). A missing required value shows as italic red "Missing". Rows tint by status (needs-fixing rose, already-exists amber, selected grey).
  - _Already exist view_: no checkbox; title, preview columns, a "Matches" column (`match.fields` labels), and a trash icon button per row; where `match.existingValues` exist the existing value is shown struck through under the new one when they differ.
  - _Need fixing view_: row checkbox, a Row column (`rowNumber`), title, preview columns where the invalid cell is a text input with a red border and the error text under it (for example "Email is missing", "Phone is not valid"), and an "Update" button per row.
- **Selection**: select-all and "Delete N rows" cover the current page only (the table is server-paged), and the selection clears when the chip, the page or the data changes. Deleting a whole bucket is "Delete all N" (by bucket), never a client-side selection across pages.
- **Missing cells and tones**: the italic red "Missing" comes from the API's row error with code `blank` on that field; the browser never decides a value is missing or computes a bucket. The avatar tone is chosen from a stable non-personal value (the row number modulo the avatar's tones), not from the name.
- **Actions**: Update calls `updateImportRow`; on success the row moves to its new bucket and the counts refresh; on failure the error stays under the cell. Delete (selected rows, a row's trash icon, or "Delete all N" for a bucket) calls `removeImportRows`.
- **Start**: the primary button is "Start import" (the design's label); the counts live in the banner and in a confirm that opens when unresolved rows exist: "Import 38, skip 5? The 5 skipped rows are listed afterwards and can be downloaded to fix and upload again." It is disabled when zero rows are ready (with a hint). Calls `startImport`.

### Detail page

`ImportDetailPage` already shows counts and skipped rows. Add: status copy and a "Continue import" link (to the wizard) for non-final statuses; CANCELLED state; a Refresh button (no automatic polling) while the import is `VALIDATING`, `PENDING` or `PROCESSING`; Refresh button while the import is `PENDING` or `PROCESSING` (so the old "reload for progress" toast goes away).

### Data layer

New operations in `app/graphql/` named per the naming rule: `CreateImport`, `ValidateImport`, `UpdateImportRow`, `RemoveImportRows`, `StartImport`, `CancelImport`, `FetchActiveImport` (no arguments), `FetchImportRows($importId, $filters)`, `FetchImportKind($kind)` (the API's `importKind`: fields, `titleLabel`, `matchKey` and `limits` in one call, so it replaces the separate fields and limits queries). `FetchImportRows` sends the API's `filters` input (`bucket`, `page`, `perPage`) and selects the shared pagination fields through the existing `connectionFields` fragment (`count`, `nextPage`, `prevPage`, `totalPages`) plus `allData`. `importFields` (list and detail) gains `cancelRequested`; a new `importWizardFields` adds the headers, mapping, bucket counts and progress counters; `importRowFields` and `importKindFields` select a row (each error's `field`, `code`, `message`, `ofRow`) and a kind. Validate each against the API's committed `schema.graphql`. There is no polling: the validating and importing screens and the detail page have a Refresh button that refetches `FetchImport`, and a page opened again reads the import afresh (`cache-and-network`).

### What gets deleted in the last slice

`ImportUsersDialog.tsx`, the users-specific `UploadStep`, `PreviewStep` and `ColumnMappingStep`, `rowChecks.ts`, `USER_IMPORT_FIELDS`, `useImportUsers`, `SkippedRowsCard` and the browser parse in `csv.ts` were deleted in the wizard commit, not a last slice: the API no longer has `importUsers` or `skippedRows`, so the old flow could not work against it. `csv.ts` went entirely (the API reads the headers; `previewImportFile` is not used).

## Expected Behaviour per Role

| Role        | Happy path                                                 | Empty                                                                      | Loading                                                       | Error                                                                                                                             | Permission denied                                                      |
| ----------- | ---------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Super admin | Upload, map, review, start, watch, land on the detail page | zero ready rows: Start disabled with a hint; no rows in a tab: empty state | spinner on first load, progress screens with a Refresh button | bad file or mapping: message under the control; network failure: an error message under Refresh, and Refresh can be pressed again | non-super-admin: redirected by the layout gate; API `FORBIDDEN`: toast |

## Source of Truth

The API owns the import, its rows, their buckets, counts and status; the web renders them and sends edits. The web never computes a bucket. `importFields` is the source of field names, aliases and required marks. The URL query only carries `role` and `returnTo`.

## Acceptance Criteria

1. WHEN a super admin opens `/imports/new/users?role=user` with no active import THE SYSTEM SHALL show the Upload step with the template download and the file limit the API returns through `importLimits` (5 MB today; the web hardcodes no number).
2. IF the chosen file is not `.csv` or is over the API's `maxFileBytes` THEN THE SYSTEM SHALL show the reason and not upload it; IF the API refuses the file at `createImport` (for example more than the row ceiling, malformed, not UTF-8) THEN THE SYSTEM SHALL show the API's message on the Upload step.
3. WHEN the user continues from Upload THE SYSTEM SHALL upload the original file once through `createImport` and show the Map step with the API's fields auto-matched by alias.
4. IF a required field has no column, or one column is chosen for two fields, THEN Continue SHALL be disabled and the problem shown under that field.
5. WHEN the user continues from Map THE SYSTEM SHALL call `validateImport` and show the validating progress with a Refresh button; WHEN the user presses Refresh THE SYSTEM SHALL run the import query again and show the new count, and move to the review once the import is `NEEDS_REVIEW`. THE SYSTEM SHALL NOT poll.
6. WHEN the import is `NEEDS_REVIEW` THE SYSTEM SHALL show the three bucket chips with the API's counts as toggle filters, every row when no chip is active, the view's banner, and the table described in the Preview step.
7. WHEN the user edits a needs-fixing cell and presses Update THE SYSTEM SHALL call `updateImportRow` and move the row to its new bucket and refresh the counts; IF it is still invalid THEN the error SHALL stay under the cell.
8. WHEN the user deletes rows (selected, a row's trash icon, or all in a bucket) THE SYSTEM SHALL call `removeImportRows` and refresh the counts.
9. WHILE rows are unresolved THE SYSTEM SHALL still allow "Start import", after a confirm that states how many import and how many are skipped; IF no row is ready THEN Start SHALL be disabled.
10. WHEN the user starts the import THE SYSTEM SHALL call `startImport` and show "N of M imported" (`processedRows / toImportCount`) with a Refresh button and a Cancel import button, without polling; WHEN the user presses Refresh and the import has finished THE SYSTEM SHALL open `/imports/:id`.
11. WHEN the user presses Cancel import THE SYSTEM SHALL call `cancelImport` and show that rows already saved were kept.
12. WHEN the user reloads, or closes and reopens the wizard, during any step THE SYSTEM SHALL resume at the step that matches the import's status, found by the id in the URL or by `fetchActiveImport`.
13. IF the active import's kind or role differ from the page THEN THE SYSTEM SHALL offer Continue or Discard and SHALL NOT silently resume it.
14. IF validation or import ends `FAILED` THEN THE SYSTEM SHALL show the import's `errorMessage` and a Start over action, not the Upload step.
15. WHEN the user presses Discard import THE SYSTEM SHALL call `cancelImport` and go to `returnTo`; `returnTo` outside the app SHALL be ignored.
16. WHERE a kind is added to `IMPORT_KINDS` with its API importer THE SYSTEM SHALL run the whole wizard for it with no change to the wizard components.
17. THE SYSTEM SHALL use design tokens and the shared UI components named in Q6, work at 390 px and 1280 px widths, be keyboard operable, and announce errors (`role="alert"`).
18. Existing `/imports` and `/imports/:id` keep working; `ImportDetailPage` shows the cancelled and in-progress states.
19. WHEN rows are selected THE SYSTEM SHALL limit select-all and "Delete N rows" to the current page and SHALL clear the selection when the chip, page or data changes.
20. WHEN a row has an API error with code `blank` on a field THE SYSTEM SHALL show that cell as italic red "Missing"; THE SYSTEM SHALL NOT decide missing values or buckets in the browser.
21. WHILE the user prefers reduced motion THE SYSTEM SHALL show the Importing illustration without animation; the animation otherwise uses the motion tokens.
22. Tests written and passing; `npm run lint`, `npm run typecheck` and `npm run format` clean.

## Done When

A super admin clicks Import CSV on the Users page, uploads a CSV, maps columns, sees every row in Ready, Already exist or Needs fixing, fixes one bad cell and deletes one row, starts the import, watches it progress, and lands on the finished import; reloading at any step resumes where they were.

## Testing Plan

Mocked Playwright only: there is no unit runner and no new dependency (decided 2026-11-28). Every run needs the user's approval and a running app, so pure logic lives in `model/` and `utils.ts` and is exercised through these specs.

| Layer                           | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Count |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| Playwright e2e (mocked GraphQL) | upload and map (bad extension, over the API's limit, auto-match, duplicate column, missing required); happy path to the finished import; needs-fixing path with inline fix and delete; already-exists tab; start with unresolved rows (confirm) and with zero ready (disabled); Cancel while importing; reload resumes at each step; mismatched role (Continue / Discard); abandoned import from yesterday (Continue / Discard); FAILED shows its message; a failed Refresh retried; two tabs (row removed elsewhere); double-click Start sends one `startImport`; session expiry mid-import; permission denied; `returnTo` sanitising; a second fake kind renders the wizard; the new detail-page states | ~20   |

## Design alignment (the six screens, checked 2026-11-28)

| Screen              | Matches                                                                                                              | Deliberate difference or note                                                                                          |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1 Upload            | heading, drop zone, ".csv, up to 5 MB", How to import card, Download template, Discard import, Continue              | the limit text comes from `importLimits`; step texts come from the kind config                                         |
| 2 Map columns       | two-column list, required asterisk, "(optional)", arrows, dropdowns, Start over, Continue                            | the patient fields (name, phone, email, body part, case details) belong to Module 1; this feature ships the users kind |
| 3 Preview, all rows | chips, summary line, select-all, avatar title, Status tags, row tints, "Delete N rows", Start over, Start import     | the summary adds "They will be skipped" (unresolved rows do not block)                                                 |
| 4 Already exist     | active chip, amber banner with "Delete all N", Matches column, struck-through old values, per-row trash              | banner copy says the rows are skipped instead of "Delete them to import the rest"                                      |
| 5 Need fixing       | red banner with "Delete all N", Row column, inline input with red error text, Update                                 | error wording follows the field label from the API locale                                                              |
| 6 Importing         | heading, illustration, progress bar, "N of M", Cancel import, no footer                                              | a Validating screen is not in the design and reuses this layout                                                        |
| Not in the design   | confirm dialog for unresolved rows, abandoned or mismatched import prompt (Continue / Discard), failed-import screen | kept for safety; flagged for the designer                                                                              |

## Rollback Plan

The wizard is a new route; the dialog and `importUsers` stay until the last slice. Revert by switching `ImportUsersButton` back to the dialog.

## Effort Estimate

Config, route, data layer 1 day; Upload and Map 1; Validating and Importing screens with Refresh 1; Preview (chips, tabs, inline fix, delete, confirm) 2; detail page and cleanup 1; e2e and polish 1. About 7 days after the API slices that each depend on.

## Files Reference

| File                                                                                                                                                                                                                       | Change                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/routes.ts`, `app/routes/import-new.tsx`                                                                                                                                                                               | new route and thin entry                                                                                                                                                                                        |
| `app/features/imports/ImportWizardPage.tsx`, `model/kinds.ts`, `model/previewColumns.tsx` (column builder and cell-edit logic, kept out of `PreviewTable` to stay under 300 lines), `types.ts`, `constants.ts`, `utils.ts` | wizard page, kind config, types                                                                                                                                                                                 |
| `app/features/imports/components/*`                                                                                                                                                                                        | `WizardHeader`, `UploadStep`, `MapColumnsStep`, `ValidatingStep`, `PreviewStep`, `PreviewTable`, `BucketChips`, `EditableCell`, `StartConfirmDialog`, `ImportingStep` (generic; replace the user-specific ones) |
| `app/features/imports/components/RowTitleCell.tsx`, `PreviewBanner.tsx`, `ImportingIllustration.tsx`                                                                                                                       | title cell (shared `Avatar` with a row-number tone plus the title), per-view banner (shared `Banner` variants), CSV-to-table animation (motion tokens, reduced-motion fallback)                                 |
| `app/features/imports/hooks/*`                                                                                                                                                                                             | `useWizardImport`, `useImportFields`, `useImportRows`, `useImportActions` (create, validate, update, remove, start, cancel), refresh                                                                            |
| `app/graphql/{mutations,queries}/import*.ts`, `fragments.ts`                                                                                                                                                               | new operations and fragments                                                                                                                                                                                    |
| `app/features/imports/ImportDetailPage.tsx`, `ImportsPage.tsx`, `components/importColumns.tsx`, `hooks/useImports.ts` (the list is a `CrudScreen` since PR #6; `ImportsTable` is gone), `ImportStatusTag.tsx`              | new statuses, Refresh button, continue link                                                                                                                                                                     |
| `app/features/imports/components/ImportUsersButton.tsx`, `app/routes/users.tsx`                                                                                                                                            | link to the wizard                                                                                                                                                                                              |
| `e2e/specs/imports/*`, `e2e/page-object/ImportWizardPage.ts` (registered in `e2e/fixtures/index.ts`), import mocks in `e2e/fixtures/graphql.ts`                                                                            | e2e                                                                                                                                                                                                             |
| (last slice) `ImportUsersDialog.tsx`, `PreviewStep.tsx` (old), `rowChecks.ts`, `mapping.ts` user fields, `useImportUsers.ts`, `SkippedRowsCard.tsx`                                                                        | deleted                                                                                                                                                                                                         |

## Must Not Change

- `/imports` list and `/imports/:id` behaviour for finished imports, including "Download error file" (the skipped-rows card is removed with the API's `skippedRows` field, as Module 1 tasks 7b and W6 plan).
- The Users page itself, its invite actions and its table.
- `shared/ui` component APIs.
- The existing dialog and `importUsers` flow until the last slice.

## Out of Scope

Update-on-duplicate; undo; email or push notifications; delimiter and encoding detection; files over the API's limit; patients, providers, facilities importers and their pages; the Providers and Case managers pages in the design.

## Related

- API spec `saas-api/specs/001-generic-import-engine/`
- CRM plan rows to amend: see the API spec

## Reopened Scope
