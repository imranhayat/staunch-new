#!/usr/bin/env node
/**
 * Screenshots every marketing page at every width, then lists anything that looks cut off.
 *
 *   E2E_BASE_URL=http://localhost:4180 node scripts/screenshot-pages.mjs [--pages a,b] [--widths 320,768] [--out dir] [--theme dark]
 *
 * Needs a running production build (`npm run build`, then `react-router-serve`). It never starts a server and
 * refuses to run without E2E_BASE_URL, so it cannot hit the dev server by accident.
 *
 * For each page and width it writes:
 *   <out>/<page>/<width>/full.png        the whole page with motion off (every section in its final state)
 *   <out>/<page>/<width>/pinned-NN-PP.png a viewport shot of each pinned (sticky) stage at PP% of its scroll
 *   <out>/report-<pages>.json and .md       horizontal overflow and text cut by the viewport edge or by a clipping parent
 */
/* global window, document, getComputedStyle, NodeFilter */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { chromium } from '@playwright/test';

const PAGES = {
  ai: '/services/ai-development-services',
  bliv: '/case-studies/bliv',
  'coming-soon': '/company',
  edtech: '/industries/edtech',
  healthtech: '/industries/healthtech',
  home: '/',
  homebldr: '/case-studies/homebldr',
  instashowing: '/case-studies/instashowing',
  karpa: '/case-studies/karpa',
  'our-work': '/our-work',
  privacy: '/privacy-policy',
  proptech: '/industries/proptech',
};
const WIDTHS = [320, 390, 600, 701, 768, 900, 1024, 1440];
const HEIGHT = 900;
const PINNED_STEPS = [0.15, 0.5, 0.9];

function arg(name, fallback) {
  const at = process.argv.indexOf(`--${name}`);
  return at > -1 ? process.argv[at + 1] : fallback;
}

const base = process.env.E2E_BASE_URL;
if (!base) {
  console.error('Set E2E_BASE_URL to a production build, e.g. E2E_BASE_URL=http://localhost:4180');
  process.exit(1);
}
const pageNames = arg('pages', Object.keys(PAGES).join(',')).split(',');
const widths = arg('widths', WIDTHS.join(',')).split(',').map(Number);
const out = path.resolve(arg('out', '.screenshots'));
const theme = arg('theme', 'light');
if (theme !== 'light' && theme !== 'dark') {
  console.error('--theme must be light or dark');
  process.exit(1);
}

/** The app reads its theme from localStorage before first paint, so set it ahead of every page script. */
async function useTheme(context) {
  await context.addInitScript((value) => window.localStorage.setItem('wa-theme', value), theme);
}

/** Runs inside the page: finds text that is cut off. Returns plain data. */
function findCutOff(viewportOnly) {
  const vw = document.documentElement.clientWidth;
  const issues = [];
  const describe = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls =
      typeof el.className === 'string'
        ? el.className.trim().split(/\s+/).slice(0, 4).join('.')
        : '';
    return `${el.tagName.toLowerCase()}${id}${cls ? `.${cls}` : ''}`;
  };
  const section = (el) => {
    const host = el.closest('section, footer, header, nav');
    return host ? describe(host) : 'body';
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent || !node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0)
      continue;
    if (el.closest('[aria-hidden="true"], [hidden], .sr-only')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) continue;
    if (viewportOnly && (rect.bottom < 0 || rect.top > window.innerHeight)) continue;

    // Walk up: the visible box is the text box cut by every clipping ancestor.
    let clipped = null;
    let parent = el;
    while (parent && parent !== document.documentElement) {
      const ps = getComputedStyle(parent);
      const clips = [ps.overflowX, ps.overflowY].some((v) => v === 'hidden' || v === 'clip');
      if (clips && parent !== document.body) {
        const box = parent.getBoundingClientRect();
        const cutX = Math.max(box.left - rect.left, rect.right - box.right, 0);
        const cutY = Math.max(box.top - rect.top, rect.bottom - box.bottom, 0);
        const partialX = cutX > 2 && cutX < rect.width - 2;
        const partialY = cutY > 2 && cutY < rect.height - 2;
        if (partialX || partialY) {
          clipped = { by: describe(parent), cutX: Math.round(cutX), cutY: Math.round(cutY) };
          break;
        }
      }
      parent = parent.parentElement;
    }
    const outside =
      (rect.left < -2 && rect.right > 2) || (rect.right > vw + 2 && rect.left < vw - 2);
    if (clipped || outside) {
      issues.push({
        by: clipped ? clipped.by : 'viewport edge',
        cut: clipped
          ? `${clipped.cutX}x${clipped.cutY}px`
          : `${Math.round(Math.max(-rect.left, rect.right - vw, 0))}px`,
        el: describe(el),
        section: section(el),
        text: node.textContent.trim().slice(0, 40),
      });
    }
  }
  // Cards and pills (a filled, rounded box) that straddle the viewport edge.
  for (const el of document.querySelectorAll('body *')) {
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0)
      continue;
    if (style.backgroundColor === 'rgba(0, 0, 0, 0)' || style.borderTopLeftRadius === '0px')
      continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 40 || rect.height < 20 || rect.width > vw) continue;
    if (viewportOnly && (rect.bottom < 0 || rect.top > window.innerHeight)) continue;
    const straddles =
      (rect.left < -2 && rect.right > 2) || (rect.right > vw + 2 && rect.left < vw - 2);
    if (!straddles) continue;
    issues.push({
      by: 'viewport edge',
      cut: `${Math.round(Math.max(-rect.left, rect.right - vw, 0))}px of ${Math.round(rect.width)}px`,
      el: describe(el),
      section: section(el),
      text: (el.textContent || '').trim().slice(0, 40),
    });
  }
  return {
    overflowX: document.documentElement.scrollWidth - vw,
    issues,
  };
}

/** Runs inside the page: the sticky stages, as scroll ranges. */
function findPinned() {
  const stages = [];
  for (const el of document.querySelectorAll('*')) {
    if (getComputedStyle(el).position !== 'sticky') continue;
    const track = el.parentElement;
    if (!track) continue;
    const h = track.getBoundingClientRect().height;
    if (
      h < window.innerHeight * 1.8 ||
      el.getBoundingClientRect().height < window.innerHeight * 0.6
    )
      continue;
    stages.push({ height: h, top: track.getBoundingClientRect().top + window.scrollY });
  }
  return stages;
}

async function settle(page) {
  // Lazy images load as they scroll into view; walk the page once, then return to the top.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += HEIGHT * 0.7) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
}

const browser = await chromium.launch();
const report = [];

for (const name of pageNames) {
  const url = PAGES[name];
  if (!url) {
    console.error(`Unknown page "${name}". Pages: ${Object.keys(PAGES).join(', ')}`);
    process.exit(1);
  }
  for (const width of widths) {
    const dir = path.join(out, name, String(width));
    await mkdir(dir, { recursive: true });

    // Pass 1: motion off, so every section shows its final state.
    const still = await browser.newContext({
      colorScheme: theme,
      reducedMotion: 'reduce',
      viewport: { height: HEIGHT, width },
    });
    await useTheme(still);
    const page = await still.newPage();
    await page.goto(base + url, { waitUntil: 'networkidle' });
    await settle(page);
    await page.screenshot({ fullPage: true, path: path.join(dir, 'full.png') });
    const { issues, overflowX } = await page.evaluate(findCutOff, false);
    report.push({ issues, overflowX, page: name, width });
    await still.close();

    // Pass 2: motion on, one viewport shot per pinned stage and scroll step.
    const live = await browser.newContext({
      colorScheme: theme,
      reducedMotion: 'no-preference',
      viewport: { height: HEIGHT, width },
    });
    await useTheme(live);
    const moving = await live.newPage();
    await moving.goto(base + url, { waitUntil: 'networkidle' });
    await settle(moving);
    const stages = await moving.evaluate(findPinned);
    for (const [index, stage] of stages.entries()) {
      for (const step of PINNED_STEPS) {
        const y = stage.top + (stage.height - HEIGHT) * step;
        await moving.evaluate((v) => window.scrollTo(0, v), y);
        await moving.waitForTimeout(300);
        const label = `pinned-${String(index + 1).padStart(2, '0')}-${String(Math.round(step * 100)).padStart(2, '0')}`;
        await moving.screenshot({ path: path.join(dir, `${label}.png`) });
        const found = await moving.evaluate(findCutOff, true);
        report.push({
          issues: found.issues.filter(
            (i) => i.by !== 'viewport edge' || i.section.includes('section'),
          ),
          overflowX: found.overflowX,
          page: name,
          stage: label,
          width,
        });
      }
    }
    await live.close();
    console.log(
      `${name} (${theme}) @ ${width}: ${issues.length} cut, overflow ${overflowX}px, ${stages.length} pinned`,
    );
  }
}
await browser.close();

await writeFile(
  path.join(out, `report-${pageNames.join('+')}.json`),
  JSON.stringify(report, null, 2),
);
const lines = ['# Screenshot report', ''];
for (const row of report) {
  if (!row.issues.length && row.overflowX <= 0) continue;
  lines.push(`## ${row.page} @ ${row.width}${row.stage ? ` (${row.stage})` : ''}`);
  if (row.overflowX > 0) lines.push(`- horizontal overflow: ${row.overflowX}px`);
  const unique = new Map();
  for (const issue of row.issues) unique.set(`${issue.section}|${issue.el}|${issue.by}`, issue);
  for (const issue of unique.values()) {
    lines.push(`- ${issue.section} > ${issue.el} "${issue.text}" cut ${issue.cut} by ${issue.by}`);
  }
  lines.push('');
}
await writeFile(path.join(out, `report-${pageNames.join('+')}.md`), lines.join('\n'));
console.log(`Done. Screenshots and the report in ${out}`);
