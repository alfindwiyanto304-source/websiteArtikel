/**
 * Admin Keystatic (/keystatic). Kolom di sini harus sejalan dengan src/content.config.ts.
 * Keystatic menolak membuka file yang punya kolom yang tidak terdaftar di sini.
 */
import { collection, config, fields, singleton } from '@keystatic/core';
import { NAMA } from './src/config';
import category from './src/data/category.json';
import { tanggalWib, teksBerbatas } from './src/keystatic/fields';

/* "local" di komputer; "github" bila diatur lewat environment variable. */
const storage =
  import.meta.env.PUBLIC_KEYSTATIC_STORAGE === 'github'
    ? ({ kind: 'github', repo: import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` } as const)
    : ({ kind: 'local' } as const);

const gambarArtikel = { directory: 'src/assets/articles', publicPath: '../../assets/articles/' };
const lokasiVideo = { directory: 'public/video', publicPath: '/video/' };
const gambarPenulis = { directory: 'src/assets/authors', publicPath: '../../assets/authors/' };

const wajib = { validation: { isRequired: true } } as const;
const teksWajib = (label: string, extra: { description?: string; multiline?: boolean } = {}) =>
  fields.text({ label, ...extra, validation: { isRequired: true } });

/** Gambar: unggah file, atau URL luar beserta ukurannya. */
const bidangGambar = (lokasi: typeof gambarArtikel) => ({
  upload: fields.image({ label: 'Unggah gambar', description: 'Dipakai bila diisi. Ukuran dibaca otomatis.', ...lokasi }),
  src: fields.text({ label: 'Atau URL gambar luar', description: 'Isi juga lebar dan tinggi.' }),
  width: fields.integer({ label: 'Lebar (px), untuk URL' }),
  height: fields.integer({ label: 'Tinggi (px), untuk URL' }),
});

export default config({
  storage,
  ui: {
    brand: { name: NAMA },
    navigation: {
      Redaksi: ['articles', 'authors', 'series'],
      'Data situs': ['kabar', 'kontak', 'studio'],
    },
  },

  collections: {
    articles: collection({
      label: 'Artikel',
      path: 'src/content/articles/*',
      slugField: 'title',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'category'],
      schema: {
        title: fields.slug({
          name: { label: 'Judul', validation: { isRequired: true } },
          slug: {
            label: 'Slug (alamat halaman)',
            description: 'Huruf kecil, 3–6 kata kunci, tanpa "yang", "untuk", "sebagai", "dan", "di". Jangan diubah setelah terbit.',
            validation: { pattern: { regex: /^[a-z0-9]+(-[a-z0-9]+)*$/, message: 'Hanya huruf kecil, angka, dan tanda hubung' } },
          },
        }),
        // kolom lama di file contoh; slug sebenarnya diambil dari nama file
        slug: fields.ignored(),
        deck: teksWajib('Pengantar', { multiline: true, description: 'Satu atau dua kalimat. Bila ada kutipan jawaban, isi dengan peran penjawab, mis. "Art director".' }),
        category: fields.select({
          label: 'Category',
          description: 'Wajib. Nilai yang tersimpan adalah nama category; daftarnya di src/data/category.json.',
          options: category.map((c) => ({ label: c.name, value: c.name })),
          defaultValue: category[0]!.name,
        }),
        author: fields.relationship({ label: 'Penulis', collection: 'authors', ...wajib }),
        series: fields.relationship({ label: 'Seri (opsional)', collection: 'series' }),
        tags: fields.array(fields.text({ label: 'Tag', validation: { isRequired: true } }), {
          label: 'Tag',
          itemLabel: (p) => p.value || 'Tag baru',
          validation: { length: { min: 1 } },
        }),
        jenis: fields.text({ label: 'Jenis tulisan (opsional)', description: 'Mis. "Esai" atau "Wawancara". Belum ditampilkan di situs.' }),
        tanya: fields.text({
          label: 'Kutipan jawaban (opsional)',
          description: 'Untuk artikel tanya-jawab. Bila diisi, tampil di depan pengantar. Kosongkan bila tidak perlu.',
          multiline: true,
        }),
        date: tanggalWib({ label: 'Tanggal terbit' }),
        readingTime: fields.integer({ label: 'Lama baca (menit)', validation: { isRequired: true, min: 1 } }),
        sponsored: fields.checkbox({ label: 'Konten bersponsor' }),
        sorotan: fields.checkbox({
          label: 'Sorotan beranda',
          description: 'Foto besar di bawah kabar singkat. Bila beberapa dicentang, dipakai yang terbaru. Tidak ada yang dicentang = artikel terbaru.',
        }),
        wajibBaca: fields.checkbox({
          label: 'Wajib baca',
          description: 'Tiga artikel tercentang terbaru tampil di blok Wajib baca beranda. Kurang dari tiga = ditambah artikel terpanjang.',
        }),

        cover: fields.object(
          {
            ...bidangGambar(gambarArtikel),
            alt: fields.text({ label: 'Teks alt', description: 'Gambarkan isi foto untuk pembaca layar.' }),
          },
          { label: 'Foto utama (wajib)' },
        ),
        video: fields.object(
          {
            mp4: fields.file({ label: 'Unggah video MP4', description: 'Tanpa suara, sebaiknya di bawah 10 MB.', ...lokasiVideo }),
            mp4Url: fields.text({ label: 'Atau URL video MP4', description: 'Untuk video di layanan lain, atau file yang ditaruh manual di public/video (tulis /video/nama.mp4).' }),
            webm: fields.file({ label: 'Unggah video WebM (opsional)', description: 'Versi cadangan, biasanya lebih kecil.', ...lokasiVideo }),
            webmUrl: fields.text({ label: 'Atau URL video WebM' }),
          },
          {
            label: 'Video utama (opsional)',
            description: 'Bila diisi, video diputar otomatis tanpa suara menggantikan foto utama di halaman artikel dan di Sorotan beranda. Foto utama tetap wajib: dipakai sebagai poster, kartu, dan gambar bagikan.',
          },
        ),
        credit: fields.text({ label: 'Kredit foto', description: 'Tampil di "Foto utama" dan di atas galeri.' }),
        gallery: fields.array(
          fields.object({ ...bidangGambar(gambarArtikel), caption: fields.text({ label: 'Caption' }) }),
          { label: 'Galeri', itemLabel: (p) => p.fields.caption.value || 'Gambar' },
        ),
        links: fields.array(fields.object({ label: teksWajib('Teks tautan'), url: teksWajib('URL') }), {
          label: 'Info lanjut',
          itemLabel: (p) => p.fields.label.value || 'Tautan',
        }),

        seo: fields.object(
          {
            title: teksBerbatas({ label: 'Judul SEO', batas: 60, description: 'Kosong = judul artikel.' }),
            description: teksBerbatas({ label: 'Meta description', batas: 155, multiline: true, description: 'Kosong = pengantar.' }),
            ogImage: fields.image({ label: 'Gambar Open Graph', description: 'Kosong = foto utama. Ideal 1200×630.', ...gambarArtikel }),
            keyword: fields.text({ label: 'Kata kunci utama' }),
            canonical: fields.url({ label: 'Canonical URL', description: 'Isi hanya bila tulisan ini aslinya terbit di alamat lain.' }),
            noindex: fields.checkbox({ label: 'Noindex (sembunyikan dari mesin pencari)' }),
          },
          { label: 'SEO' },
        ),

        body: fields.markdoc({ label: 'Isi artikel', extension: 'md', options: { image: gambarArtikel } }),
      },
    }),

    authors: collection({
      label: 'Penulis',
      path: 'src/data/authors/*',
      slugField: 'name',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Nama', validation: { isRequired: true } } }),
        order: fields.integer({ label: 'Urutan tampil', defaultValue: 100, ...wajib }),
        role: teksWajib('Peran'),
        email: fields.text({
          label: 'Email',
          validation: { isRequired: true, pattern: { regex: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'Email belum valid' } },
        }),
        bio: teksWajib('Bio', { multiline: true }),
        photo: fields.object(bidangGambar(gambarPenulis), { label: 'Foto (potret 4:5)' }),
      },
    }),

    series: collection({
      label: 'Seri',
      path: 'src/data/series/*',
      slugField: 'name',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Nama seri', validation: { isRequired: true } } }),
        order: fields.integer({ label: 'Urutan tampil', defaultValue: 100, ...wajib }),
        description: teksWajib('Deskripsi', { multiline: true }),
      },
    }),
  },

  singletons: {
    kabar: singleton({
      label: 'Kabar singkat',
      path: 'src/data/kabar',
      format: { data: 'json' },
      schema: {
        items: fields.array(
          fields.object({
            title: teksWajib('Judul'),
            source: teksWajib('Sumber'),
            age: teksWajib('Umur, mis. "3 j" atau "1 h"'),
            url: teksWajib('URL'),
            gambar: fields.image({ label: 'Gambar kecil (opsional)', description: 'Tampil persegi di beranda.', directory: 'src/assets/kabar', publicPath: '../assets/kabar/' }),
          }),
          { label: 'Kabar', itemLabel: (p) => p.fields.title.value || 'Kabar baru' },
        ),
      },
    }),

    kontak: singleton({
      label: 'Kontak',
      path: 'src/data/kontak',
      format: { data: 'json' },
      schema: {
        items: fields.array(
          fields.object({ need: teksWajib('Keperluan'), who: teksWajib('Siapa'), email: teksWajib('Email') }),
          { label: 'Daftar kontak', itemLabel: (p) => p.fields.need.value || 'Kontak baru' },
        ),
      },
    }),

    studio: singleton({
      label: 'Alamat studio',
      path: 'src/data/studio',
      format: { data: 'json' },
      schema: {
        address: teksWajib('Alamat', { multiline: true }),
        phone: teksWajib('Telepon'),
        hours: teksWajib('Jam kerja'),
        social: fields.array(fields.object({ name: teksWajib('Nama'), url: teksWajib('URL') }), {
          label: 'Media sosial',
          itemLabel: (p) => p.fields.name.value || 'Akun baru',
        }),
      },
    }),
  },
});
