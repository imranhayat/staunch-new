// The Design System page and the Design canvas supply their own React (18) as a global. Libraries inside the bundle
// (Radix, motion) import `react/jsx-runtime`; bundling React 19's copy would make elements React 18 rejects (error #31).
// This shim builds the same elements with the global React.createElement, which both 18 and 19 understand.
const React = window.React;

export const Fragment = React.Fragment;

export function jsx(type, props, key) {
  const { children, ...rest } = props;
  const config = key === undefined ? rest : { ...rest, key };
  return children === undefined
    ? React.createElement(type, config)
    : React.createElement(type, config, children);
}

export function jsxs(type, props, key) {
  const { children, ...rest } = props;
  const config = key === undefined ? rest : { ...rest, key };
  return React.createElement(type, config, ...children);
}

export const jsxDEV = jsx;
