# End-to-end tests

Playwright tests for the site. Conventions live in `.claude/rules/e2e-playwright.md`: specs state intent and assert, and page objects own every locator and action.

## Run them

Start the dev server yourself (`npm run dev`), then:

```bash
npm run e2e                                  # everything
npx playwright test e2e/specs/landing        # one folder
npm run e2e:ui                               # Playwright UI mode
```

First time on a machine: `npx playwright install chromium`.

The config reads `E2E_BASE_URL` (default `http://localhost:5173`). If it is unset and nothing is running, Playwright starts `npm run dev` for you.

## Layout

```
e2e/
  fixtures/       the custom `test` (a `landingPage` fixture) and env helpers
  page-object/    BasePage and one class per screen
  specs/
    landing/      the home page: sections, navigation, mobile menu, carousels
    design-system/  component states and motion on /design-system
```

Import `test` and `expect` from `e2e/fixtures`, never from `@playwright/test`. Use `getByRole` and `getByLabel`, and never `waitForTimeout`.
