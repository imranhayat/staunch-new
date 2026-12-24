<!-- generated -->
Motion: Entrance motion from the design file, written once in motion.css and applied by layouts and primitives. Pages never add their own: AuthFrame animates every auth screen, AppChrome every in-app screen, CrudScreen every list, Dialog every dialog. Reveal and Stagger are for blocks inside a card. Every entrance is off under reduced motion.

**Preview.** `Staunch.Showcase.MotionSection`, the same section the app's design-system page renders.

**Override hook.** This section is made of other components. Hooks present: `.ds-c-Typography`, `.ds-c-Button`, `.ds-c-Reveal`, `.ds-c-Stagger`, `.ds-c-GrowBar`, `.ds-c-CountUp`, `.ds-c-DrawPath`. Change it through the tokens, or ask the developer.

**Source.** `app/features/design-system/components/sections/motion`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
