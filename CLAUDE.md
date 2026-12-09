# Konteks proyek: web media kreatif

Bahasa kerja: **Bahasa Indonesia** (balas pengguna dalam bahasa Indonesia).

## Apa ini
Situs media kreatif Indonesia, terinspirasi **It's Nice That** (itsnicethat.com), tapi tampilannya
**harus terasa berbeda**, bukan tiruan. Nama media belum ditentukan; sementara dipakai "Nama Media"
(`NAMA` di `src/config.ts`).

Ini proyek terpisah dari DUG Press (dugpress.com). Jangan dicampur.

## Teknologi
Astro 7 (situs statis, TypeScript strict) + Keystatic (CMS), tanpa Tailwind atau library UI.
React hanya dipakai admin Keystatic; halaman pembaca tidak memuatnya. Deploy ke Vercel
(repo GitHub: alfindwiyanto304-source/websiteArtikel).
Perintah: `npm run dev` (admin di http://127.0.0.1:4321/keystatic), `npm run build`
(menjalankan `astro check` dulu), `npm run preview`.
`_legacy/` berisi versi HTML lama sebagai cadangan dan acuan tampilan; jangan diubah atau dihapus.

## Struktur
```
src/content/articles/   Artikel (.md, nama file = slug)
src/data/               authors/ dan series/ (satu JSON per entri), category, kabar, kontak, studio, disiplin
src/content.config.ts   Schema Zod semua isi
keystatic.config.ts     Kolom admin
src/keystatic/          Kolom kustom admin (tanggal WIB, penghitung karakter)
src/layouts/Base.astro  head + meta SEO, header, bilah category mengambang, menu, cari, footer
src/components/         Komponen
src/scripts/            JavaScript browser (hanya untuk yang interaktif)
src/lib/                content.ts (pembaca konten), url.ts, jsonld.ts (schema.org)
src/pages/              Halaman + rss.xml, sitemap.xml, robots.txt
src/styles/global.css   Semua gaya
```

## Hal yang perlu dijaga
- URL situs hanya di `site` pada `astro.config.mjs`. URL tanpa garis miring di akhir.
- Link internal dibuat lewat `src/lib/url.ts`.
- Kolom konten harus sama di `src/content.config.ts` dan `keystatic.config.ts`.
- Slug artikel = nama file. Kolom `slug` di frontmatter contoh diabaikan.
- Admin ikut di-build hanya bila environment variable mode github lengkap (lihat `astro.config.mjs`).
  Mode github belum disiapkan (GitHub App belum dibuat) dan belum pernah diuji online.
- `#shell-top` memakai `display: contents` supaya header sticky berfungsi; jangan diubah.
- `compressHTML: true` disengaja: mode bawaan menghapus spasi antar elemen dan menggeser tata letak.
- Markdown memakai prosesor Sätteri bawaan; penataan badan artikel ada di `ArticleBody.astro`.
- Slug artikel: huruf kecil, 3–6 kata, kata kunci utama, tanpa "yang", "untuk", "sebagai", "dan", "di".
- Cara menulis artikel dan arti kolom SEO ada di README.md.
- **Category** (dulu "rubrik"): daftar hanya di `src/data/category.json`; admin, schema, menu, beranda, dan sitemap membacanya.
  Nilai yang tersimpan di artikel = **nama** (`category: Advice + Resources`), alamat halaman = slug (`/category/advice-resources`).
  Tautan lama `/rubrik/...` dialihkan permanen lewat `vercel.json`. `tanya` (kutipan jawaban) opsional untuk semua category.

## Arah desain (sudah disetujui pengguna; jangan diubah tanpa diminta)
- **Editorial dan tenang.** Ruang kosong lega, gambar jadi pusat perhatian, tanpa bingkai,
  bayangan, atau tekstur dekoratif.
- **Huruf:** judul memakai **Instrument Serif** bobot regular; teks dan UI memakai **Inter**.
  Ini sengaja kebalikan dari It's Nice That (mereka sans untuk judul, serif untuk teks).
- **Warna:** kertas `#F7F5F0`, alas `#ECE7DE`, tinta `#1C1B19`, abu `#6B6760`, garis `#D9D4CA`,
  satu aksen merah bata `#C8401E`. Khusus beranda ada dua warna pita: lime `#ECFF7E` (blok category)
  dan oranye muda `#FFD493` (Wajib baca); di atasnya teks abu memakai `#5E5A54`/`#4A4740` agar kontras.
- **Tag** berupa teks kecil biasa, bukan chip.
- **Header:** Cari di kiri, logo + tagline (`TAGLINE_HEADER`) di tengah, Menu di kanan; mengecil saat digulir.
  Strip atas sudah dihapus.
- **Bilah mengambang** (`BilahCategory.astro`): bilah tinta di bawah layar berisi NM., 4 category, dan Cari;
  ≤1080px category diringkas jadi tombol "Category ▾" yang membuka menu.
- **Beranda (v2, mengikuti mockup pengguna):** Kabar singkat (4 item bergambar) → Sorotan besar dengan
  kotak teks kertas → Terbaru (grid 3 kolom, `KartuRingkas`) → satu pita lime per category (judul,
  "Lihat semua dari …", panel 3 artikel) → pita Wajib baca → formulir newsletter saja → footer gelap.
  Sorotan = artikel bercentang `sorotan` terbaru (atau artikel terbaru); Wajib baca = bercentang `wajibBaca`,
  dilengkapi artikel terpanjang hingga 3.
- **Rail kiri** (`.block` + `.rail`) masih dipakai di halaman selain beranda.
- **Gerak** (`src/scripts/motion.ts`, tanpa library): muncul saat di-scroll (fade + naik 28px, 0,9 dtk,
  berurutan), paralaks halus di Sorotan, slider Kabar singkat (panah + titik, kartu di tepi memudar),
  bilah turun saat menggulir ke bawah, video tanpa suara autoplay saat terlihat + tombol jeda.
  Harus tetap mati untuk `prefers-reduced-motion`; isi tidak boleh tersembunyi bila JS gagal
  (kelas `js-motion` dipasang di <head> dengan pengaman 3 detik).
- **Video**: kolom `video` artikel (MP4 + WebM cadangan, unggah ke `public/video` atau URL). File yang
  ditaruh manual harus lewat kolom URL; kolom unggah Keystatic membuang alamat yang bukan unggahannya.
- **Halaman artikel** mengikuti ritme artikel It's Nice That: foto utama dulu, lalu judul, pengantar,
  info 2 kolom (penulis/tanggal/baca/seri + tag), teks 680px rata kiri di kolom 960px yang di tengah,
  kutipan di dalam paragraf, galeri dikumpulkan di akhir, kredit + bagikan, panel "Info lanjut +
  Tentang penulis", lalu "Lainnya dari [tag]". Header menampilkan "Sedang membaca" + garis progres.
- **Menu layar penuh** gelap (warna tinta) dengan 5 kolom: Category, Nama Media, Seri, Tim redaksi, Ikuti.

### Yang harus DIHINDARI (pengguna menyebut versi awal "AI slop")
Garis tebal dan bayangan offset di semua elemen, label huruf kapital mono di mana-mana, nomor category
raksasa, pita warna penuh selain dua pita beranda di atas, tekstur halftone sebagai gambar, gradien, emoji, grid padat 3 kolom
tanpa ruang lega. Ikuti bobot huruf ringan dan ruang kosong yang lega.

## Konten
Semua isi adalah **karangan/contoh**: judul artikel, nama tim redaksi, email @namamedia.id, alamat,
telepon. Foto contoh dari picsum.photos (butuh internet). Formulir kirim karya dan newsletter masih
demo dan belum terhubung ke server.

## Kemungkinan langkah berikutnya
- Ganti nama media dan konten contoh dengan yang asli.
- Buat GitHub App supaya admin bisa dipakai online (langkah di README.md).
- Sambungkan formulir ke layanan email/form.
- Bila dibutuhkan: draf / jadwal terbit untuk artikel.

## Cara kerja
Setelah mengubah tampilan, cek di lebar desktop (±1440px) dan ponsel (±390px).
Jaga aksesibilitas: kontras cukup, elemen interaktif bisa difokus, target sentuh ≥ 44px.
