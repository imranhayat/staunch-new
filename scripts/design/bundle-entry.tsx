// Entry of the Design System artifact's component bundle. It sets `window.Staunch`:
//   Staunch.<Component>   every export of app/shared/ui/*, each wrapped in a router so link components render
//   Staunch.Showcase.<X>Section|Sections|Demo   every section of the app's design-system page (component previews)
// Every component also gets a `ds-c-<Name>` class on its root (ds-hooks.ts) so overrides.css can restyle it everywhere.
//   Staunch.Sections.<Name>   one section of the marketing pages, to lay out new pages (sections-entry.tsx)
//   Staunch.Pages.<Name>  a whole marketing page inside the real layout (navbar, footer), as the app renders it
import '../../app/shared/styles/app.css';

import { NuqsAdapter } from 'nuqs/adapters/react-router/v8';
import { type ComponentType, createElement, useMemo } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';

import {
  AiPage,
  CASE_STUDY_SLUGS,
  CaseStudyPage,
  CompanyPage,
  EdtechPage,
  getCaseStudy,
  HealthtechPage,
  LandingPage,
  ProptechPage,
} from '@/features/landing';
import { MarketingLayout } from '@/layouts/marketing/MarketingLayout';
import type { NavTone } from '@/shared/layout';

import { installHooks, registerHook } from './ds-hooks';
import { SECTIONS } from './sections-entry';

installHooks();

type AnyComponent = ComponentType<Record<string, unknown>>;

const isComponent = (name: string, value: unknown): value is AnyComponent =>
  /^[A-Z]/.test(name) &&
  (typeof value === 'function' ||
    (typeof value === 'object' && value !== null && '$$typeof' in value));

/** Wraps a component in a memory router and keeps its static members (`Card.Header`...). */
function withRouter(Component: AnyComponent): AnyComponent {
  const Wrapped: AnyComponent = (props) =>
    createElement(RouterProvider, {
      router: createMemoryRouter([
        {
          path: '*',
          element: createElement(NuqsAdapter, null, createElement(Component, props)),
        },
      ]),
    });
  return Object.assign(Wrapped, Component);
}

const modules = import.meta.glob<Record<string, unknown>>('/app/shared/ui/*/index.{ts,tsx}', {
  eager: true,
});

const flat: Record<string, unknown> = {};
const conflicts: string[] = [];
for (const namespace of Object.values(modules)) {
  for (const [name, value] of Object.entries(namespace)) {
    if (name in flat) {
      conflicts.push(name);
    } else if (isComponent(name, value)) {
      registerHook(name, value);
      flat[name] = withRouter(value);
    } else {
      flat[name] = value;
    }
  }
}

const showcaseModules = import.meta.glob<Record<string, unknown>>(
  '/app/features/design-system/components/sections/*.tsx',
  { eager: true },
);
const showcase: Record<string, unknown> = {};
for (const namespace of Object.values(showcaseModules)) {
  for (const [name, value] of Object.entries(namespace)) {
    if (/(Sections?|Demo)$/.test(name) && isComponent(name, value)) {
      showcase[name] = withRouter(value);
    }
  }
}

const sections: Record<string, unknown> = {};
for (const [name, value] of Object.entries(SECTIONS)) {
  if (isComponent(name, value)) sections[name] = withRouter(value);
}

function pageApp(Page: ComponentType, navTone: NavTone = 'on-dark', path = '/') {
  function PageFrame() {
    const router = useMemo(
      () =>
        createMemoryRouter(
          [
            {
              path: '/',
              element: createElement(MarketingLayout),
              children: [
                { index: true, element: createElement(Page), handle: { navTone } },
                { path: '*', element: createElement(Page), handle: { navTone } },
              ],
            },
          ],
          { initialEntries: [path] },
        ),
      [],
    );
    return createElement(RouterProvider, { router });
  }
  return PageFrame;
}

const pages: Record<string, unknown> = {
  Landing: pageApp(LandingPage),
  AiServices: pageApp(AiPage, 'on-dark', '/services/ai-development-services'),
  Healthtech: pageApp(HealthtechPage, 'on-dark', '/industries/healthtech'),
  Edtech: pageApp(EdtechPage, 'on-dark', '/industries/edtech'),
  Proptech: pageApp(ProptechPage, 'on-dark', '/industries/proptech'),
  Company: pageApp(CompanyPage, 'on-dark', '/company'),
};
for (const slug of CASE_STUDY_SLUGS) {
  const study = getCaseStudy(slug);
  if (!study) continue;
  const key = `CaseStudy_${slug.replace(/[^A-Za-z0-9]/g, '_')}`;
  pages[key] = pageApp(
    () => createElement(CaseStudyPage, { study }),
    'on-light',
    `/case-studies/${slug}`,
  );
}

Object.assign(window, {
  Staunch: {
    ...flat,
    Showcase: showcase,
    Sections: sections,
    Pages: pages,
    __conflicts: conflicts,
  },
});
