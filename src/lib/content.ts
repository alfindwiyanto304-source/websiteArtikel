import { getImage } from 'astro:assets';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

type RawPicture = CollectionEntry<'articles'>['data']['cover'];

export interface Picture {
  src: string;
  width: number;
  height: number;
  caption?: string | undefined;
}

/** Gambar lokal diperkecil & diubah ke WebP; gambar luar dipakai apa adanya. */
async function resolvePicture(p: RawPicture): Promise<Picture> {
  if (typeof p.src === 'string') return p as Picture;
  const out = await getImage({ src: p.src, width: Math.min(p.src.width, 1800), format: 'webp' });
  return { src: out.src, width: p.src.width, height: p.src.height, caption: p.caption };
}

const byOrder = <D extends { order: number }>(list: { data: D }[]): D[] =>
  list.map((e) => e.data).sort((a, b) => a.order - b.order);

export const getRubrik = async () => byOrder(await getCollection('rubrik'));
export const getSeries = async () => byOrder(await getCollection('series'));
export const getKabar = async () => byOrder(await getCollection('kabar'));
export const getKontak = async () => byOrder(await getCollection('kontak'));
export const getDisiplin = async () => byOrder(await getCollection('disiplin'));

export async function getStudio() {
  const studio = await getEntry('studio', 'studio');
  if (!studio) throw new Error('src/data/studio.json harus punya entri ber-id "studio"');
  return studio.data;
}

export async function getAuthors() {
  const list = byOrder(await getCollection('authors'));
  return Promise.all(list.map(async (a) => ({ ...a, photo: await resolvePicture(a.photo) })));
}

const tanggal = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

/** Semua artikel, terbaru lebih dulu. Penulis/seri yang salah ketik menggagalkan build. */
export async function getArticles() {
  const [entries, rubrik, series, authors] = await Promise.all([
    getCollection('articles'),
    getRubrik(),
    getSeries(),
    getAuthors(),
  ]);

  const list = await Promise.all(
    entries.map(async (entry) => {
      const d = entry.data;
      const file = entry.filePath?.split('/').pop();
      if (file !== `${d.slug}.md`) throw new Error(`Nama file "${file}" harus sama dengan slug: ${d.slug}.md`);
      const author = authors.find((a) => a.id === d.author);
      if (!author) throw new Error(`${file}: penulis "${d.author}" tidak ada di src/data/authors.json`);
      const seri = d.series ? series.find((s) => s.id === d.series) : undefined;
      if (d.series && !seri) throw new Error(`${file}: seri "${d.series}" tidak ada di src/data/series.json`);
      const kategori = rubrik.find((r) => r.id === d.rubrik);
      if (!kategori) throw new Error(`${file}: rubrik "${d.rubrik}" tidak ada di src/data/rubrik.json`);

      return {
        ...d,
        entry,
        author,
        series: seri,
        rubrik: kategori,
        tanggal: tanggal.format(d.date),
        cover: await resolvePicture(d.cover),
        gallery: await Promise.all(d.gallery.map(resolvePicture)),
      };
    }),
  );

  return list.sort((a, b) => b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number];
