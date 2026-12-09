import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { DESKRIPSI, NAMA } from '../config';
import { getArticles } from '../lib/content';
import { artikelUrl } from '../lib/url';

export const GET: APIRoute = async (context) =>
  rss({
    title: NAMA,
    description: DESKRIPSI,
    site: context.site!,
    trailingSlash: false,
    customData: '<language>id</language>',
    items: (await getArticles()).map((a) => ({
      title: a.title,
      description: a.tanya ? `“${a.tanya}” — ${a.deck}` : a.deck,
      link: artikelUrl(a.slug),
      pubDate: a.date,
      categories: [a.category.name, ...a.tags],
    })),
  });
