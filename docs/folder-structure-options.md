# Folder structure options

Decision doc for the SaaS template. Pick one, then update `.claude/rules/` and `.cursor/rules/` together (CLAUDE.md requires both).

Sources are mostly community write-ups, not official docs. Verify details on reactrouter.com, the bulletproof-react repo and feature-sliced.design before copying any config.

## What the repo has today

Rules that cover structure: `feature-folder-structure.md`, `routes.md`, `atomic-components.md`, `reuse-existing-code.md`. No installed skill covers folder structure. (`vercel-composition-patterns` is about component APIs. `mattpocock-skills:codebase-design` is about module depth.)

Measured pain points: 4 hops to add a page (`routes.ts` -> `routing/*.routes.ts` -> `routes/*.tsx` -> feature page), 359 files in `shared/ui` (5 files per component), `features/auth` breaks its own rule (17 root files), duplicate countdown hooks, `shell/auth` vs `features/auth` naming.

## Option A: keep current, tidy it

```
app/
  routes.ts            composes 4 group files
  routing/             public, auth, onboarding, app
  routes/              thin wrappers (meta + <Page/>)
  features/<name>/     components/ hooks/ model/ index.ts
  shell/               layouts
  shared/ui, lib, styles
  graphql/             central queries and mutations
```

- Pros: no migration. Rules already describe it. Role gates on layouts are clear.
- Cons: the complexity you flagged stays. Most work to learn for a new hire.
- Effort: low. Fix auth, dedupe hooks, rename `shell`.

## Option B: lean feature-based (bulletproof-react style)

One explicit `routes.ts`, routes point at feature pages, features own their GraphQL, one-way imports.

```
app/
  routes.ts            all routes, layouts for role gates
  features/<name>/     Page.tsx, components/, hooks/, api.ts (graphql), index.ts
  layouts/             AppLayout, AuthLayout, SuperAdminLayout
  shared/              ui/ (one file per component), lib/, styles/
  root.tsx
```

- Rule: `shared` -> `features` -> `app/routes`. Features never import each other. Enforce with ESLint `import/no-restricted-paths`.
- Pros: fewest hops (route -> feature page). Matches how you already think. Easy to explain in one paragraph.
- Cons: `meta()` titles need a home (feature page or helper). Needs an ESLint rule or the one-way rule drifts.
- Effort: medium. Collapse `routing/` and `routes/`, move `graphql/` into features, flatten `shared/ui`.
- Source note: bulletproof-react now suggests importing files directly instead of barrel `index.ts` files, for Vite tree-shaking (secondary source).

## Option C: route-colocated, file-based (Epic Stack style)

Code lives next to its route. Uses `@react-router/fs-routes` `flatRoutes`, or `react-router-auto-routes` (the Epic Stack guides disagree on which; check the repo).

```
app/routes/
  _app+/_layout.tsx            auth gate
  _app+/email-logs/index.tsx
  _app+/email-logs/+shared/    code only these routes use
  _auth+/login.tsx
app/components/, app/utils/    shared
```

- Pros: least indirection. URL tree equals folder tree.
- Cons: role gates and the three layout trees (public, auth, app) get encoded in file names. Features that span routes (settings, auth, onboarding) have no single home. Your `routes.md` rule bans role logic in route modules, so it needs rewriting.
- Effort: high. Best for small apps, and the sources warn it gets hard to manage as it grows.

## Option D: Feature-Sliced Design (FSD)

Layers `app > pages > widgets > features > entities > shared`, each split into slices, then segments (`ui`, `api`, `model`, `lib`). A layer imports only from layers below it. `processes` is deprecated.

- Pros: strict, documented, well suited to large teams.
- Cons: the most concepts to learn. Every layer and segment is a decision, and decisions are what you called overkill. Many small SaaS starters use only `app`, `pages`, `shared`, which is Option B under other names.
- Effort: highest.

## Comparison

|                         | A tidy | B lean            | C colocated | D FSD   |
| ----------------------- | ------ | ----------------- | ----------- | ------- |
| Hops to add a page      | 4      | 2                 | 1           | 3       |
| Concepts to learn       | high   | low               | low         | highest |
| Migration effort        | low    | medium            | high        | highest |
| Fits role-gated layouts | yes    | yes               | awkward     | yes     |
| Scales to a large team  | ok     | ok with lint rule | weaker      | best    |

## Recommendation

Option B. It removes most of what feels over-engineered without changing the layout and role-gate model you already have. Pair it with a short rule file and one ESLint import-boundary rule so the structure stays enforced.

## Decisions needed

1. Which option?
2. Delete the unused `shared/ui` components, or keep the full kit?
3. Keep `design-system` (74 files) in the template? As-is, dev-only, or separate package?
4. Barrel `index.ts` files: keep, or import files directly?

## Sources

- bulletproof-react project structure: https://github.com/alan2207/bulletproof-react (docs/project-structure.md)
- Feature-Sliced Design: https://feature-sliced.design
- Remix flat routes: https://remix.run/resources/remix-flat-routes
- React Router file-based routing guide: https://blog.logrocket.com/file-based-routing-react-router-v7/
