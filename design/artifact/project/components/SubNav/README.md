<!-- generated -->
Sub Navigation: Vertical navigation for one area of the product, for example account settings. The current page has aria-current page, a tinted row and an accent icon. Links are plain anchors, or a router link through asChild.

A vertical list of links for one section of the product (account settings, for example). Give it an `aria-label`.

**Exports.** `SubNav`, `SubNavHeading`, `SubNavItem`, all on `window.Staunch`.

**Override hook.** `.ds-c-SubNav`. A rule under `/* SubNav */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-SubNavHeading`, `.ds-c-SubNavItem`, `.ds-c-UserIcon`, `.ds-c-LockIcon`, `.ds-c-ShieldCheckIcon`.

**Source.** `app/shared/ui/sub-nav`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
