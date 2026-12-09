export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const artikelUrl = (slug: string) => `/artikel/${slug}`;
export const categoryUrl = (id: string) => `/category/${id}`;
export const topikUrl = (tag: string) => `/topik/${slugify(tag)}`;
export const seriUrl = (id: string) => `/seri/${id}`;
export const penulisUrl = (id: string) => `/penulis/${id}`;
