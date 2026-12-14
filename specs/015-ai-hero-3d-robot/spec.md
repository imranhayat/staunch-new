---
spec_issue_number:
spec_issue_url:
status: in-progress # draft | ready | in-progress | blocked | human-review | done
priority: P2
approver: # TBD: the one person who may set status: done
branch: main
---

# AI hero: 3D robot that follows the cursor

## Clarifications

### Session 2026-12-14

- Q1: Source of the design? → A: the artifact "Staunch — Hero with cursor-tracking robot" (claude.ai/artifact/6iQ5Pczxb7KvbzXbGzp8QB). It is a standalone page with a three.js scene; the robot is built from primitives, with no model file.
- Q2: How close must it be? → A: the owner asked for "exact same" functionality: same model, lights, camera, pointer maths, easing, idle breathing and blinking. Code quality and load cost are ours to improve.
- Q3: Dependency? → A: `three` 0.187.0 (the version the artifact bundles) and `@types/three`.

## Context

The AI Services hero shows a photo of a robot with an eye overlay that follows the pointer. The owner supplied a real-time 3D robot that turns its head, body, face, shoulders and antenna toward the cursor, breathes and blinks. It replaces the photo.

## Audience & Roles

| Role    | Where                                     | Can they use it? |
| ------- | ----------------------------------------- | ---------------- |
| Visitor | `/services/ai-development-services`, hero | Yes, public page |

## Acceptance Criteria

1. WHEN the hero loads THE SYSTEM SHALL render the robot on a `<canvas>` inside the area between the hero hairlines, using the artifact's camera (fov 30, z 9.5), lights, materials, tone mapping and environment.
2. WHEN the pointer moves anywhere on the page THE SYSTEM SHALL turn the head (y 0.75, x 0.45, roll 0.06), torso (0.28), body shift (0.1), face (0.14 and 0.1), shoulders (0.05) and antenna (0.25) by the same factors as the artifact, with the same clamp of the pointer offset.
3. WHEN the pointer has not moved for 1.2 s THE SYSTEM SHALL ease back to the centre at the artifact's slow rate.
4. THE SYSTEM SHALL breathe (1.05 rad/s) and blink every 3 to 7 seconds, as in the artifact.
5. WHEN the viewport is 1024 px or wider THE SYSTEM SHALL place the robot right of centre and scale it by the stage aspect; below that it SHALL be centred under the copy at full scale.
6. WHILE the hero is off screen or the tab is hidden THE SYSTEM SHALL stop rendering.
7. WHEN the user prefers reduced motion THE SYSTEM SHALL draw one still frame and SHALL NOT track the pointer or animate. (The artifact snaps to the cursor in this case; that is a deliberate change.)
8. IF WebGL is unavailable or the scene fails to load THEN the hero SHALL still show its copy and glow with no error.
9. WHEN the component unmounts THE SYSTEM SHALL dispose of geometries, materials, the environment texture and the renderer.
10. THE `three` code SHALL load in its own client-only chunk, after hydration. No server render of the canvas.
11. `npm run typecheck`, eslint, prettier, build and Playwright pass; no file over 300 lines.

## Must Not Change

Hero copy, buttons, hairlines and corner marks, the 1440 px layout of the text, other pages, the SEO and structured data.

## Out of Scope

The home page hero, click-to-poke on the robot (the artifact has none), a poster image.

## Done When

All criteria hold in screenshots at 1440, 1024, 768 and 390 px, and the old robot assets and code are removed.
