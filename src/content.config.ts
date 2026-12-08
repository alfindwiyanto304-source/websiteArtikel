import { defineCollection, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const RUBRIK_ID = ['karya', 'sudut', 'bekal', 'skena'] as const;

/** URL luar (wajib isi lebar & tinggi) atau file di src/assets/ (ukuran dibaca otomatis). */
const picture = (image: SchemaContext['image'], extra: z.ZodRawShape = {}) =>
  z.union([
    z.strictObject({
      src: z.url({ protocol: /^https?$/ }),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      caption: z.string().optional(),
      ...extra,
    }),
    z.strictObject({ src: image(), caption: z.string().optional(), ...extra }),
  ]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug: huruf kecil, angka, dan tanda hubung'),
        deck: z.string().min(1),
        rubrik: z.enum(RUBRIK_ID),
        tags: z.array(z.string().min(1)).min(1),
        author: z.string(),
        series: z.string().optional(),
        jenis: z.string().optional(),
        date: z.coerce.date(),
        readingTime: z.number().int().positive(),
        sponsored: z.boolean().default(false),
        tanya: z.string().optional(),
        cover: picture(image),
        gallery: z.array(picture(image)).default([]),
        credit: z.string().optional(),
        links: z.array(z.strictObject({ label: z.string(), url: z.string() })).default([]),
      })
      .refine((a) => a.rubrik !== 'bekal' || !!a.tanya, {
        message: 'Artikel rubrik Bekal wajib punya "tanya"',
        path: ['tanya'],
      }),
});

const order = z.number().int();

const rubrik = defineCollection({
  loader: file('./src/data/rubrik.json'),
  schema: z.strictObject({ id: z.enum(RUBRIK_ID), order, name: z.string(), description: z.string() }),
});

const series = defineCollection({
  loader: file('./src/data/series.json'),
  schema: z.strictObject({ id: z.string(), order, name: z.string(), description: z.string() }),
});

const authors = defineCollection({
  loader: file('./src/data/authors.json'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      order,
      name: z.string(),
      role: z.string(),
      email: z.email(),
      bio: z.string(),
      photo: picture(image),
    }),
});

const kabar = defineCollection({
  loader: file('./src/data/kabar.json'),
  schema: z.strictObject({ id: z.string(), order, title: z.string(), source: z.string(), age: z.string(), url: z.string() }),
});

const kontak = defineCollection({
  loader: file('./src/data/kontak.json'),
  schema: z.strictObject({ id: z.string(), order, need: z.string(), who: z.string(), email: z.email() }),
});

const studio = defineCollection({
  loader: file('./src/data/studio.json'),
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

export const collections = { articles, rubrik, series, authors, kabar, kontak, studio, disiplin };
