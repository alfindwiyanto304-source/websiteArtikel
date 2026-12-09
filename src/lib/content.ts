import { getImage } from 'astro:assets';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

type RawPicture = CollectionEntry<'articles'>['data']['cover'];

export interface Picture {
  src: string;
  width: number;
  height: number;
  alt?: string | undefined;
  caption?: string | undefined;
}

/** Gambar unggahan diperkecil & diubah ke WebP; gambar luar dipakai apa adanya. */
async function resolvePicture(p: RawPicture): Promise<Picture> {
  const { upload, alt, caption } = p;
  if (!upload) return { src: p.src ?? '', width: p.width ?? 0, height: p.height ?? 0, alt, caption };
  const out = await getImage({ src: upload, width: Math.min(upload.width, 1800), format: 'webp' });
  return { src: out.src, width: upload.width, height: upload.height, alt, caption };
}

async function keJpg(file: ImageMetadata | undefined) {
  if (!file) return undefined;
  return (await getImage({ src: file, width: Math.min(file.width, 1200), format: 'jpg' })).src;
}

const byOrder = <D extends { order: number }>(list: { id: string; data: D }[]): (D & { id: string })[] =>
  list.map((e) => ({ ...e.data, id: e.id })).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

export const getCategories = async () => byOrder(await getCollection('category'));
export const getSeries = async () => byOrder(await getCollection('series'));
/** Kabar singkat; gambar (opsional) diperkecil ke WebP persegi. */
export async function getKabar() {
  const list = byOrder(await getCollection('kabar'));
  return Promise.all(
    list.map(async (k) => ({
      ...k,
      gambar: k.gambar ? (await getImage({ src: k.gambar, width: 192, height: 192, fit: 'cover', format: 'webp' })).src : undefined,
    })),
  );
}
export const getKontak = async () => byOrder(await getCollection('kontak'));
export const getDisiplin = async () => byOrder(await getCollection('disiplin'));

export async function getStudio() {
  const studio = await getEntry('studio', 'studio');
  if (!studio) throw new Error('src/data/studio.json harus punya entri ber-id "studio"');
  return studio.data;
}

export async function getAuthors() {
  const list = byOrder(await getCollection('authors'));
  return Promise.all(list.map(async (a) => ({ ...a, photo: await resolvePicture(a.photo ?? {}) })));
}

const tanggal = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

/** Semua artikel, terbaru lebih dulu. Penulis/seri yang salah ketik menggagalkan build. */
export async function getArticles() {
  const [entries, categories, series, authors] = await Promise.all([
    getCollection('articles'),
    getCategories(),
    getSeries(),
    getAuthors(),
  ]);

  const list = await Promise.all(
    entries.map(async (entry) => {
      const d = entry.data;
      const file = `${entry.id}.md`;
      const author = authors.find((a) => a.id === d.author);
      if (!author) throw new Error(`${file}: penulis "${d.author}" tidak ada di src/data/authors/`);
      const seri = d.series ? series.find((s) => s.id === d.series) : undefined;
      if (d.series && !seri) throw new Error(`${file}: seri "${d.series}" tidak ada di src/data/series/`);
      const category = categories.find((c) => c.name === d.category);
      if (!category) throw new Error(`${file}: category "${d.category}" tidak ada di src/data/category.json`);

      return {
        ...d,
        slug: entry.id,
        entry,
        /* gambar Open Graph dari file (khusus atau foto utama), diubah ke JPG agar terbaca semua platform */
        ogImage: await keJpg(d.seo?.ogImage ?? d.cover.upload),
        author,
        series: seri,
        category,
        tanggal: tanggal.format(d.date),
        cover: await resolvePicture(d.cover),
        video: resolveVideo(d.video),
        gallery: await Promise.all(d.gallery.map(resolvePicture)),
      };
    }),
  );

  return list.sort((a, b) => b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}

/** Video utama: unggahan didahulukan, lalu URL. Kosong = tanpa video. */
function resolveVideo(v: CollectionEntry<'articles'>['data']['video']) {
  const mp4 = v?.mp4 || v?.mp4Url || undefined;
  const webm = v?.webm || v?.webmUrl || undefined;
  return mp4 || webm ? { mp4, webm } : undefined;
}

export type Video = NonNullable<ReturnType<typeof resolveVideo>>;

/** Jumlah artikel per halaman di halaman category. */
export const PER_HALAMAN = 12;

export type Article = Awaited<ReturnType<typeof getArticles>>[number];
