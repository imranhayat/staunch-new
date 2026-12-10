# Tasks: motion system from the design file

## Setup

- [x] Spec, plan, tasks
- [x] DS proposal text for the three tokens (in `plan.md` Delivery Log)

## Flows

### Flow: foundation (AC5, AC7, AC8)

- [x] `motion.css`: pending-DS tokens, `mo-*` keyframes, `enter-*` utilities, stagger
- [x] `shared/ui/motion/*`
- [x] `.claude/rules/motion.md` and ESLint rule
- [x] Showcase section

### Flow: auth (AC1, AC2)

- [x] `AuthFrame` entrance, success and sent primitives

### Flow: app shell (AC2, AC3)

- [x] `AppChrome` `PageEnter`, `CrudScreen` stagger

### Flow: overlays (AC4)

- [x] Dialog enter and exit, drawer and sheet token alignment

### Flow: states (AC6)

- [x] EmptyState, Skeleton, Progress

### Flow: verify

- [x] lint, typecheck, production build
- [ ] e2e, visual and reduced-motion check (needs the user's go-ahead to use localhost)
