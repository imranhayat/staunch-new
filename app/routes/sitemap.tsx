import { absoluteUrl, SITEMAP_PAGES } from '@/shared/seo';

export function loader() {
  const urls = SITEMAP_PAGES.map(
    (page) => `  <url>\n    <loc>${absoluteUrl(page.path)}</loc>\n  </url>`,
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
