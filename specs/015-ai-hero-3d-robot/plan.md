# Plan: AI hero 3D robot

## Approach

- `app/features/landing/components/ai/hero/robot/` holds the feature code:
  - `robot-palette.ts`: colours and the chest-mark polygon (data only).
  - `build-robot.ts`: builds the model and returns the groups the animation moves.
  - `robot-pose.ts`: pure functions: pointer to offset, easing, pose from state. Unit-testable, no three.js import beyond types.
  - `robot-scene.ts`: renderer, camera, lights, resize, render loop, pointer listener, dispose. Exports `createRobotScene(stage, options)`.
  - `HeroRobot.tsx`: React wrapper. Imports `robot-scene` with `import()` inside an effect, so three.js is a separate client chunk.
- Named imports from `three` so the bundler drops unused classes. `RoundedBoxGeometry` and `RoomEnvironment` come from `three/examples/jsm`.
- The loop is frame-rate independent (per-frame factors from the artifact are scaled by `dt * 60`; identical at 60 fps).
- Rendering runs only while the stage intersects the viewport and the tab is visible.
- Layout: from 1024 px the stage is absolute between the hairlines and the vertical guides; below it is a block under the copy (`min(70vw, 440px)` high, at least 300 px).
- The glow is a CSS radial gradient built with `color-mix` on the brand token.

## Alternatives rejected

- Keep the photo and fake the 3D: not the same functionality.
- `@react-three/fiber`: adds a React renderer and about 150 KB for one static scene.
- Ship a baked glTF model: the artifact builds it from code; code is smaller and exact.

## Risks

- Bundle: three.js adds a lazy chunk. It loads after hydration, so it does not block text or LCP.
- WebGL context limits and failure: handled by try/catch around construction.

## Release Gate

| Gate                                          | Status  |
| --------------------------------------------- | ------- |
| typecheck, eslint, prettier, build            | pending |
| Playwright                                    | pending |
| Screenshots 1440 / 1024 / 768 / 390           | pending |
| Chunk is lazy (not in the route's initial JS) | passed  |

## Delivery Log

- 2026-12-14: Built. `three` 0.187.0 + `@types/three`. Robot code in `ai/hero/robot/` (constants, chest-mark data, model, pose maths, scene), lazy wrapper `HeroRobot.tsx`, CSS glow `HeroGlow.tsx`. Removed the photo robot, `RobotFace`, `use-pointer-look`, three hero images and the eye colour token. three.js is a separate 587 kB (149 kB gzip) chunk loaded only by the AI route, after hydration. Checked: draw calls stop when the hero scrolls out of view; one canvas after leaving and returning; no console errors. Found and fixed during review: `w-full` on the stage overrode the insets on desktop, making the canvas 1440 wide instead of 1238 (robot sat too far right). Reduced motion draws one still frame (the artifact snaps to the cursor instead; deliberate change). Frame-rate independent easing, identical at 60 fps. e2e 43/43; typecheck, eslint, prettier, build clean.
- Note: `public/images/og/ai.jpg` still shows the old robot photo.
