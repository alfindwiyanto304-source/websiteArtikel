/** Data terstruktur schema.org. */
import { DESKRIPSI, NAMA } from '../config';
import type { Article } from './content';
import { penulisUrl } from './url';

export interface Crumb {
  name: string;
  path: string;
}

const abs = (path: string, site: URL) => new URL(path, site).href;
const orgId = (site: URL) => abs('/#organization', site);

/** Organization + WebSite di semua halaman, ditambah remah roti dan node halaman. */
export function graph(
  site: URL,
  studio: { phone: string; social: { url: string }[] },
  crumbs: Crumb[],
  extra: object[],
) {
  // tautan "#" (belum diisi) tidak ikut
  const sameAs = studio.social.map((s) => s.url).filter((u) => /^https?:\/\//.test(u));
  const nodes: object[] = [
    { '@type': 'Organization', '@id': orgId(site), name: NAMA, url: abs('/', site), ...(sameAs.length && { sameAs }) },
    {
      '@type': 'WebSite',
      '@id': abs('/#website', site),
      name: NAMA,
      url: abs('/', site),
      description: DESKRIPSI,
      inLanguage: 'id-ID',
      publisher: { '@id': orgId(site) },
    },
    ...extra,
  ];
  if (crumbs.length) {
    nodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Beranda', path: '/' }, ...crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: abs(c.path, site),
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

export function newsArticle(site: URL, a: Article, opts: { url: string; description: string; image: string }) {
  const keywords = [...new Set([a.seo?.keyword, ...a.tags].filter(Boolean))];
  return {
    '@type': 'NewsArticle',
    headline: a.title,
    description: opts.description,
    image: [abs(opts.image, site)],
    datePublished: a.date.toISOString(),
    inLanguage: 'id-ID',
    articleSection: a.category.name,
    keywords: keywords.join(', '),
    author: { '@type': 'Person', name: a.author.name, url: abs(penulisUrl(a.author.id), site) },
    publisher: { '@id': orgId(site) },
    mainEntityOfPage: opts.url,
  };
}

export function person(site: URL, p: { id: string; name: string; role: string; bio: string; photo: { src: string } }) {
  return {
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    description: p.bio,
    url: abs(penulisUrl(p.id), site),
    ...(p.photo.src && { image: abs(p.photo.src, site) }),
    worksFor: { '@id': orgId(site) },
  };
}
