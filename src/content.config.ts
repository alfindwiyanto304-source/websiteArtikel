import { defineCollection, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import category from './data/category.json';

/* Kolom di sini harus sejalan dengan keystatic.config.ts. */

/* Nama category = nilai yang tersimpan di artikel; sumbernya src/data/category.json. */
const NAMA_CATEGORY = category.map((c) => c.name) as [string, ...string[]];

/** File yang diunggah (`upload`) atau URL luar (`src` + lebar & tinggi). */
const gambar = (image: SchemaContext['image']) =>
  z.strictObject({
    upload: image().optional(),
    src: z.url({ protocol: /^https?$/ }).optional(),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    alt: z.string().optional(),
    caption: z.string().optional(),
  });

const gambarWajib = (image: SchemaContext['image']) =>
  gambar(image).refine((p) => p.upload || (p.src && p.width && p.height), {
    message: 'Unggah gambar, atau isi URL gambar beserta lebar dan tinggi',
  });

const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    // slug = nama file (bukan kolom "slug" di frontmatter)
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        slug: z.string().optional(),
        deck: z.string().min(1),
        category: z.enum(NAMA_CATEGORY),
        tags: z.array(z.string().min(1)).min(1),
        author: z.string(),
        series: z.string().nullish(),
        jenis: z.string().optional(),
        tanya: z.string().optional(),
        date: z.coerce.date(),
        readingTime: z.number().int().positive(),
        sponsored: z.boolean().default(false),
        sorotan: z.boolean().default(false),
        wajibBaca: z.boolean().default(false),
        cover: gambarWajib(image),
        /* video utama: file di public/video (unggahan admin) atau URL luar; foto utama jadi poster */
        video: z
          .strictObject({
            mp4: z.string().nullish(),
            mp4Url: z.string().nullish(),
            webm: z.string().nullish(),
            webmUrl: z.string().nullish(),
          })
          .optional(),
        gallery: z.array(gambarWajib(image)).default([]),
        credit: z.string().optional(),
        links: z.array(z.strictObject({ label: z.string(), url: z.string() })).default([]),
        seo: z
          .strictObject({
            title: z.string().optional(),
            description: z.string().optional(),
            ogImage: image().optional(),
            keyword: z.string().optional(),
            canonical: z.url().optional(),
            noindex: z.boolean().default(false),
          })
          .optional(),
      }),
});

const order = z.number().int().default(100);

const categories = defineCollection({
  loader: file('./src/data/category.json'),
  schema: z.strictObject({ id: z.string(), order, name: z.string(), description: z.string() }),
});

const series = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/series' }),
  schema: z.strictObject({ order, name: z.string(), description: z.string() }),
});

const authors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/authors' }),
  schema: ({ image }) =>
    z.strictObject({
      order,
      name: z.string(),
      role: z.string(),
      email: z.email(),
      bio: z.string(),
      photo: gambar(image).optional(),
    }),
});

/** File { "items": [...] } menjadi satu entri per baris, urutannya dipertahankan. */
const daftar = (path: string) =>
  file(path, {
    parser: (text) =>
      (JSON.parse(text).items as Record<string, unknown>[]).map((item, i) => ({ ...item, id: String(i), order: i })),
  });

const kabar = defineCollection({
  loader: daftar('./src/data/kabar.json'),
  schema: ({ image }) =>
    z.strictObject({ id: z.string(), order, title: z.string(), source: z.string(), age: z.string(), url: z.string(), gambar: image().optional() }),
});

const kontak = defineCollection({
  loader: daftar('./src/data/kontak.json'),
  schema: z.strictObject({ id: z.string(), order, need: z.string(), who: z.string(), email: z.email() }),
});

const studio = defineCollection({
  loader: file('./src/data/studio.json', { parser: (text) => [{ ...JSON.parse(text), id: 'studio' }] }),
  schema: z.strictObject({
    id: z.string(),
    address: z.string(),
    phone: z.string(),
    hours: z.string(),
    social: z.array(z.strictObject({ name: z.string(), url: z.string() })),
  }),
});

const disiplin = defineCollection({
  loader: file('./src/data/disiplin.json'),
  schema: z.strictObject({ id: z.string(), order, name: z.string() }),
});

export const collections = { articles, category: categories, series, authors, kabar, kontak, studio, disiplin };
