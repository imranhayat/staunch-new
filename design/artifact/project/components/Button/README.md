Button is the single action control: use it for every click that does something, and a link only for navigation.

**Variants.** `primary` (default) is the one main action on a screen. `secondary` for supporting actions, `tonal` for a soft call to action, `ghost` for low-emphasis actions, `danger` for destructive ones. The `site-*` variants (DM Mono, uppercase) are for the marketing site only.

**Sizes.** `sm` 32px, `md` 40px, `lg` 48px. Icon-only buttons use `icon-sm`, `icon-md`, `icon-lg`.

**What you provide.** A label as `children`, and `onClick` or `asChild` around a link. Pass `leftIcon` or `rightIcon` for icons. Set `busy` while a task runs, and `disabled` when the action is unavailable.

**Do.** Keep one primary button per view. Write verbs ("Book a call"). **Don't.** Put two primary buttons side by side, or hide the only call to action behind another element.
