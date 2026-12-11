# Staunch

The Staunch marketing site. A static, server-rendered React app with a landing page at `/` and a design-system reference at `/design-system`. There is no backend, login or API.

**Stack:** React Router 8 (framework mode, SSR), Vite, React 19, TypeScript (strict), Tailwind CSS v4, `motion`, Embla carousel, Phosphor icons. Tests are Playwright.

## Run it

Needs Node 20 or newer and npm.

```bash
npm install --legacy-peer-deps
npm run dev          # http://localhost:5173
```

| Command                         | What it does                                    |
| ------------------------------- | ----------------------------------------------- |
| `npm run dev`                   | Dev server with hot reload                      |
| `npm run build` / `npm start`   | Production build, then serve `build/`           |
| `npm run typecheck`             | Route typegen and `tsc`                         |
| `npm run lint` / `lint:fix`     | ESLint                                          |
| `npm run format` / `format:fix` | Prettier check or write                         |
| `npm run e2e`                   | Playwright (see [e2e/README.md](e2e/README.md)) |

Git hooks (Husky) run lint and typecheck before a commit and typecheck before a push. Commits follow Conventional Commits, single line.

## Routes

`app/routes.ts` lists every URL.

| URL              | Page                                             |
| ---------------- | ------------------------------------------------ |
| `/`              | Landing page, inside the marketing layout        |
| `/design-system` | Component reference with every variant and state |
| `*`              | 404                                              |

To add another landing page, add a route module in `app/routes/`, a feature in `app/features/<name>/`, and register it under the marketing layout in `app/routes.ts`.

## Folder layout

```
app/
  routes.ts                 every URL
  routes/                   URL entry only: title, meta, the feature page
  layouts/
    marketing/              navbar, footer and shell shared by site pages
    root/                   document, fonts, favicon links
  features/
    landing/                the home page: sections, content, motion
    design-system/          the /design-system reference page
  shared/
    ui/                     the component library (button, input, dialog, ...)
    site/                   site constants and the typed logo and icon registry
    styles/                 design tokens and Tailwind theme
    lib/  layout/           helpers used by more than one feature
public/
  logos/                    clients, tech, tools, brand, badges, social (SVG, a few WebP)
  icons/                    service and industry icons
  images/                   landing photos and illustrations (WebP)
  videos/landing/           hero and Healthtech loops (MP4 and WebM)
  fonts/                    self-hosted woff2
e2e/                        Playwright specs and page objects
specs/                      feature specs (see specs/README.md)
```

Imports flow one way: `shared` to `features` to `routes` and `layouts`. A feature never imports another feature.

## Logos, icons and media

- Use the typed registry instead of hard-coding paths: `CLIENT_LOGOS`, `TECH_LOGOS`, `TOOL_LOGOS`, `BRAND_LOGOS`, `BADGE_LOGOS`, `SOCIAL_LOGOS` and `SERVICE_ICONS`, all from `@/shared/site`. Each entry is `{ height, src, width }`.
- Logos are static, optimised SVG files used through `<img>`, so they cache and add nothing to the JS bundle. Variants for dark backgrounds end in `-white`, `-reverse` or `-dark`.
- Photos are WebP with explicit width and height. Videos are muted, loop only while in view, and stay on their poster under reduced motion (`BackgroundVideo`).
- Favicons and the web manifest are in `public/`, generated from `public/logos/brand/staunch-icon.svg`.

## Conventions

- Design tokens only: no raw hex values or one-off shadows in components. Tokens live in `app/shared/styles`.
- Named exports. Phosphor icons are imported per path with the `Icon` suffix.
- Check `app/shared/ui` before building a component.
- Files stay under about 300 lines. Split into `components/`, `hooks/` and `constants.ts`.
- Colocate tests with what they cover. E2E specs use page objects, never raw locators in a spec.
- Non-trivial work gets a spec in `specs/` first. The current one is `specs/011-staunch-home-page`.

## Deploy

The `Dockerfile` builds the app and serves it with `react-router-serve`. CI (`.github/workflows/ci.yml`) runs lint, typecheck and build on `main` and `staging`.
