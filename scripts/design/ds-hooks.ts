// Gives every design-system component a stable CSS hook, so one rule in overrides.css restyles that component
// on every page that uses it. The bundle's React.createElement is wrapped: when the element type is a registered
// component, `ds-c-<Name>` is added to its className. Nothing is wrapped in extra DOM, so layout is unchanged.
type Hookable = (
  type: unknown,
  props: Record<string, unknown> | null,
  ...rest: unknown[]
) => unknown;

const registry = new WeakMap<object, string>();

export function registerHook(name: string, type: unknown) {
  if (typeof type === 'function' || (typeof type === 'object' && type !== null)) {
    registry.set(type as object, name);
  }
}

export function installHooks() {
  const react = (window as unknown as { React: { createElement: Hookable } }).React;
  const original = react.createElement;
  react.createElement = ((type, props, ...rest) => {
    const name = typeof type === 'string' ? undefined : registry.get(type as object);
    if (name) {
      const current = props?.className;
      // A function-valued className (react-aria style) is left alone.
      if (current === undefined || typeof current === 'string') {
        const hook = `ds-c-${name}`;
        return original(
          type,
          { ...props, className: current ? `${current} ${hook}` : hook },
          ...rest,
        );
      }
    }
    return original(type, props, ...rest);
  }) as Hookable;
}
