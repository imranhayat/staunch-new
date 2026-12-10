# Tasks: Generic import wizard

Each item references the Acceptance Criterion (AC#) it satisfies. Check items off as they land. Tests are written first (`tdd`) and alongside each flow. Do not start the dev server, open localhost in a browser, or run Playwright against it without the user's approval (the no-dev-server and no-localhost-preview rules).

## Setup

- [ ] Load the repo's web skills before editing: `vercel-composition-patterns` (component structure), `typescript-advanced-types` (typed GraphQL and kind config), `tailwind-design-system` and `saas-ds-port` (tokens), `vercel-react-best-practices` (polling and rendering); `browser-regression-testing` for the browser pass (after approval)
- [ ] One pull request for the web repo, built as separate commits on `feature/generic-import-engine` (no other branches); it merges after the API pull request (`IMPORT-EXECUTION-PLAN.md` section 5).

- [x] `npm ci --legacy-peer-deps`; record `npm run lint` and `npm run typecheck` as the baseline
- [x] Table spike (plan Open Questions). The test runner is decided: Playwright only; pure logic stays in `model/` and `utils.ts`
- [x] Register `ImportWizardPage` in `e2e/fixtures/index.ts` and add the import mocks to `e2e/fixtures/graphql.ts` (required by the e2e rule) before the first spec
- [x] Copy the API branch's `schema.graphql` for validating operations (`saas-api/schema.graphql`)

## Flows

### Flow: Route, kind config, data layer (AC1, AC13, AC14)

**Dev Notes** `[Source: spec.md#route-and-entry]`

- File refs: `app/routes.ts`, `app/routes/import-new.tsx`, `features/imports/model/kinds.ts`, `features/imports/{types,constants,utils}.ts`, `app/graphql/**`
- Constraints: thin route; GraphQL operation names `<Verb><Noun>`; fragments in `fragments.ts` `[Source: plan.md#architecture--data-model-notes]`

- [x] Add the route next to the existing imports routes; route entry sets the title and renders `ImportWizardPage`
- [x] `model/kinds.ts` with the `users` config; `returnTo` sanitising; typed `buildParameters` (tested through Playwright)
- [x] GraphQL operations and fragments for all nine operations; validate against `schema.graphql`
- [x] `useWizardImport` (URL id, then `fetchActiveImport`), `useImportFields`, `useImportActions`; `stepForStatus` (tested through Playwright)
- [ ] Test strategy: mocked Playwright only (no unit runner); API `FORBIDDEN` shows the permission-denied state

### Flow: Upload and Map (AC1, AC2, AC3, AC4)

- File refs: `components/{WizardHeader,UploadStep,MapColumnsStep}.tsx`
- Notes from previous flow: fields and aliases come from `useImportFields`, never constants

- [x] Upload step with how-to card, template download, `FileUploader` (`.csv`, limit from `importLimits`) and the reason text; delete the hardcoded `USER_IMPORT_MAX_BYTES`
- [x] Map step: auto-match by alias, required marks, "Don't import", one column per field, disabled Continue with message
- [ ] `e2e/specs/imports/upload-map.spec.ts`: wrong extension, oversize, auto-match, duplicate column, missing required field
- [ ] Test strategy: mocked Playwright specs for the mapping rules and the flow

### Flow: Validating and resume (AC5, AC12)

- File refs: `components/ValidatingStep.tsx`, `hooks/useWizardImport.ts`

- [x] Progress "N of M rows checked" with a Refresh button (no polling); Cancel
- [ ] `e2e/specs/imports/resume.spec.ts`: reload during Validating and during Preview resumes the right step
- [x] No polling: `FetchImport` runs only on Refresh or when a page opens (Playwright "only when Refresh is pressed"; checked live)

### Flow: Preview (AC6)

- File refs: `components/{PreviewStep,PreviewTable,BucketChips}.tsx`, `hooks/useImportRows.ts` (same `fetchPage` shape as `useImports`; `FetchImportRows` with `filters: { bucket, page, perPage }` and the `connectionFields` fragment), `model/previewColumns.tsx` (create the column builder and cell-edit logic here first so `PreviewTable` stays under 300 lines)
- Constraints: server-paged, 50 rows per page, never compute a bucket in the browser

- [x] Chips as toggle filters with counts and disabled-when-zero (none active shows every row; clicking the active chip clears it); one-line banner per view (all rows, already exist, need fixing) with the skip wording; stepper with green checks
- [x] Components from the shared UI (use-project-components rule): `Avatar` (tone from the row number), `Banner`, `Chip`, `Tag`, `Checkbox`, `Stepper`, `Progress`; new files `RowTitleCell.tsx`, `PreviewBanner.tsx`, `ImportingIllustration.tsx` (motion tokens `duration-*`, reduced-motion fallback)
- [x] Selection scope: select-all and "Delete N rows" cover the current page only; the selection clears when the chip, page or data changes (AC19); the italic "Missing" cell renders only from the API's `blank` error (AC20)
- [x] Table views from `model/previewColumns.tsx`: all rows (select-all, avatar title column with the kind's `titleLabel`, preview columns, Status tag Ready / Already exists / error text with icon, italic "Missing", row tints); already exist (no checkbox, Matches column, struck-through existing values, per-row trash button); need fixing (Row column, input on the invalid cell with red error text, Update button)
- [ ] `e2e/specs/imports/preview.spec.ts`: switching chips, paging, matches and existing values, empty tab

### Flow: Fix, delete, start (AC7, AC8, AC9, AC10)

- File refs: `components/{EditableCell,StartConfirmDialog}.tsx`, `hooks/useImportActions.ts`
- Notes from previous flow: counts refetch after every mutation

- [x] Inline editable cells with the error text and per-row Update; row moves to its new bucket
- [x] Row selection plus the red "Delete N rows" button (appears when rows are selected), a per-row trash icon on the already-exist view, and "Delete all N" in the banner of the already-exist and need-fixing views
- [x] Primary button labelled "Start import" (design); confirm with counts when rows are unresolved; disabled when zero ready; `startImport`
- [ ] `e2e/specs/imports/fix-and-delete.spec.ts` (still invalid after Update keeps the error) and `start-and-cancel.spec.ts`

### Flow: Importing, Cancel, detail page (AC10, AC11, AC16)

- File refs: `components/ImportingStep.tsx`, `ImportDetailPage.tsx`, `ImportsPage.tsx`, `components/importColumns.tsx`, `hooks/useImports.ts`, `ImportStatusTag.tsx`

- [x] Importing screen "N of M" with Cancel import; kept-rows message after cancel
- [x] Detail page: new statuses, a Refresh button while pending, processing or validating, "Continue import" link; list tag variants
- [x] Skipped rows download from the API's signed storage link (fresh link per click, "being prepared" state with Refresh); e2e case in `detail.spec.ts`
- [x] Skipped rows table on the detail page (shared CRUD table, paged, with each row's reason) beside the CSV download; e2e cases in `detail.spec.ts`
- [x] `FailedStep` (errorMessage + Start over); mismatch dialog (Continue / Discard) (AC13, AC14); e2e case "abandoned import from yesterday" (the one-active-import rule must never leave a user stuck)
- [ ] Extra e2e: a Refresh that fails and is retried; two tabs (row removed elsewhere); double-click Start sends one `startImport`; session expiry mid-import resumes after sign-in; zero ready disables Start with a hint
- [ ] e2e: cancel while importing; finish navigates to the detail page; finished imports unchanged

### Flow: Entry point and cleanup (AC13, AC14, AC16)

- [x] `ImportUsersButton` links to the wizard with `role` and `returnTo`
- [ ] Playwright: a second fake kind config renders the wizard with no component change (AC16)
- [x] Delete `SkippedRowsCard.tsx` (the API drops `skippedRows`), `ImportUsersDialog.tsx`, old `PreviewStep.tsx`, `ColumnMappingStep.tsx`, `rowChecks.ts`, `USER_IMPORT_FIELDS`, `useImportUsers.ts`, and whole-file browser parsing no longer used
- [ ] Confirm no remaining imports of deleted code (`npm run lint`, `npm run typecheck`)

## Other Tests

- [ ] Accessibility scan at 390 px and 1280 px (Release Gate)
- [ ] `returnTo` outside the app is ignored (Playwright)

## Deep Regression Pass (before shipping)

Browser pass against the six design screens with the `browse` skill and mocked GraphQL (ask the user first: it needs a running app on localhost): console errors, listener leaks, no requests fired without a user action, focus handling in the confirm dialog. Log findings in `plan.md`'s Delivery Log.
