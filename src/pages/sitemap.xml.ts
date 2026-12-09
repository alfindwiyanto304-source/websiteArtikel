import type { APIRoute } from 'astro';
import { getArticles, getAuthors, getCategories, getSeries, PER_HALAMAN, type Article } from '../lib/content';
import { artikelUrl, penulisUrl, categoryUrl, seriUrl, topikUrl } from '../lib/url';

/* halaman statis (tanpa [parameter]) didaftar otomatis dari folder ini */
const statis = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((f) => !f.includes('[') && !f.endsWith('404.astro'))
  .map((f) => f.slice(1).replace(/\.astro$/, '').replace(/\/index$/, '/'));

/* artikel noindex, atau yang aslinya di alamat lain, tidak didaftarkan */
const masukSitemap = (site: URL) => (a: Article) =>
  !a.seo?.noindex && (!a.seo?.canonical || a.seo.canonical === new URL(artikelUrl(a.slug), site).href);

export const GET: APIRoute = async ({ site }) => {
  const [artikel, categories, series, authors] = await Promise.all([getArticles(), getCategories(), getSeries(), getAuthors()]);
  const paths = new Set([
    ...statis,
    ...categories.flatMap((c) => {
      const n = Math.ceil(artikel.filter((a) => a.category.id === c.id).length / PER_HALAMAN);
      return [categoryUrl(c.id), ...Array.from({ length: Math.max(n - 1, 0) }, (_, i) => `${categoryUrl(c.id)}/${i + 2}`)];
    }),
    ...series.map((s) => seriUrl(s.id)),
    ...authors.map((a) => penulisUrl(a.id)),
    ...artikel.flatMap((a) => a.tags.map(topikUrl)),
  ]);
  const entry = (path: string, date?: Date) =>
    `  <url><loc>${new URL(path, site)}</loc>${date ? `<lastmod>${date.toISOString()}</lastmod>` : ''}</url>`;
  const urls = [...[...paths].sort().map((p) => entry(p)), ...artikel.filter(masukSitemap(site!)).map((a) => entry(artikelUrl(a.slug), a.date))];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
