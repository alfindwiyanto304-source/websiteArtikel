# Nama Media — website

Situs media kreatif, dibuat dengan [Astro](https://astro.build) sebagai situs statis,
dengan [Keystatic](https://keystatic.com) sebagai CMS.
Versi HTML lama disimpan di `_legacy/` sebagai cadangan.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install        # sekali saja
npm run dev        # situs di http://127.0.0.1:4321, admin di /keystatic
npm run build      # cek tipe + isi, lalu bangun situs
npm run preview    # melihat hasil build (hanya tanpa mode github)
```

Font (Google Fonts) dan foto contoh (picsum.photos) butuh internet.

## Membuka admin

1. Jalankan `npm run dev`.
2. Buka **http://127.0.0.1:4321/keystatic**

Di komputer, admin memakai mode **local**: tanpa login, dan tombol *Save / Create* langsung menulis
file di folder proyek. Perubahan baru tampil di situs online setelah di-commit dan di-push:

```bash
git add -A
git commit -m "Tambah artikel baru"
git push
```

Di Vercel, admin **belum aktif** sampai mode github disiapkan (lihat di bawah).

| Menu admin | Isi | File |
|---|---|---|
| Artikel | Semua tulisan | `src/content/articles/*.md` |
| Penulis | Tim redaksi | `src/data/authors/*.json` |
| Seri | Rangkaian tulisan | `src/data/series/*.json` |
| Kabar singkat, Kontak, Alamat studio | Data situs | `src/data/kabar.json`, `kontak.json`, `studio.json` (gambar kabar di `src/assets/kabar/`) |

Daftar **category** dan disiplin tidak diubah dari admin, tetapi dari file (lihat bagian *Category*).

## Menulis artikel baru

1. Admin → **Artikel** → **Add**.
2. Isi **Judul**. Slug terisi otomatis; pendekkan jadi 3–6 kata kunci, huruf kecil, tanpa
   "yang", "untuk", "sebagai", "dan", "di". Jangan diubah setelah terbit, karena alamat lama akan mati.
3. Isi **Pengantar, Category, Penulis, Tag** (tag pertama dipakai di "Lainnya dari"),
   **Tanggal terbit** (WIB), **Lama baca**. Seri boleh kosong.
4. **Foto utama:** *Unggah gambar*, lalu isi **Teks alt**. Isi **Kredit foto** bila perlu.
5. Tulis **Isi artikel**. Gambar di tengah teks: tombol gambar di toolbar; kolom *Title* gambar
   menjadi keterangannya. Beri baris tersendiri untuk tiap gambar.
6. Opsional: **Video utama**, **Galeri**, **Info lanjut**, **SEO**, centang **Sorotan beranda** / **Wajib baca**.
7. Klik **Create**.

Aturan yang **tidak** dicegah admin tetapi menggagalkan build:

- Foto utama kosong (harus unggahan, atau URL beserta lebar dan tinggi).
- Nama category di file artikel yang tidak ada di `src/data/category.json` (mis. salah ketik).
- Menghapus penulis atau seri yang masih dipakai artikel.

Jalankan `npm run build` sebelum push; pesan errornya menyebut file dan kolomnya.
Kalau terlanjur ter-push, Vercel gagal mem-build dan versi situs sebelumnya tetap tampil.

Catatan:

- **Kalimat penutup** bergaya miring ditulis sebagai satu paragraf berisi:
  `<p class="penutup">Kalimatnya.</p>`
- Di artikel contoh, baris itu dan gambar dari URL luar tampil sebagai kode di editor. Biarkan saja;
  isinya tersimpan utuh.
- Menyimpan artikel lama merapikan gaya penulisan YAML-nya (tanda kutip, bentuk daftar). Nilainya sama.
- Tanggal di masa depan **tetap langsung terbit**; belum ada draf atau jadwal terbit.
- Urutan artikel mengikuti tanggal terbit.
- **Sorotan beranda:** artikel bercentang *Sorotan beranda* yang paling baru; bila tidak ada, artikel terbaru.
- **Wajib baca:** artikel bercentang *Wajib baca* (terbaru dulu, maks. 3); sisanya diisi otomatis dengan
  artikel berwaktu baca terlama.
- **Kabar singkat** boleh diberi gambar kecil (persegi); tanpa gambar tampil kotak abu. Semua kabar tampil
  sebagai slider (panah + titik halaman); 4 per layar di desktop.

## Video

**Video utama** (kolom di admin) menggantikan foto utama di halaman artikel dan, bila artikelnya jadi
Sorotan, di beranda. Video diputar otomatis **tanpa suara**, berulang, dan hanya saat terlihat di layar;
pembaca bisa menjedanya lewat tombol di pojok. Pengguna yang memilih "kurangi gerakan" di perangkatnya
tidak mendapat autoplay. Foto utama tetap wajib (poster, kartu, gambar bagikan).

- Isi **MP4** (dibaca semua browser) dan bila ada **WebM** sebagai cadangan.
- *Unggah* menyimpan file ke `public/video/<slug>/`; atau isi kolom URL (layanan video lain, atau file
  yang ditaruh manual di `public/video`, ditulis `/video/nama.mp4`). File yang ditaruh manual **harus**
  lewat kolom URL: kolom *Unggah* mengosongkan alamat yang tidak diunggah dari admin.
- Jaga ukuran di bawah ±10 MB (mis. 1080p, 10–20 detik, tanpa audio). File besar membuat repo berat;
  untuk video panjang pakai layanan video dan kolom URL.

**Video di tengah teks:** tulis satu paragraf yang hanya berisi tautan ke file videonya, boleh dua
(MP4 lalu WebM). Teks tautan pertama menjadi keterangan. Video ini memakai tombol kontrol biasa dan
datanya baru dimuat saat mendekati layar.

```
[Proses di studio. © Nama kreator](/video/contoh/bunga.mp4) [WebM](/video/contoh/bunga.webm)
```

Video contoh di `public/video/contoh/` adalah klip CC0 dari MDN; hapus bila sudah ada video asli
(juga dari artikel `ilustrator-arsip-visual-pasar-tradisional`).

## Animasi

Semua di `src/scripts/motion.ts` dan bagian "Gerak, slider & video" di `global.css`, tanpa library:
kartu dan judul bagian muncul pelan saat di-scroll (`data-reveal`), foto/video Sorotan bergeser sedikit
(paralaks, `data-parallax`), bilah mengambang turun saat menggulir ke bawah dan kembali saat ke atas.
Semuanya mati bila pengguna memilih "kurangi gerakan".
- **Kutipan jawaban** (`tanya`) opsional untuk semua category. Bila diisi, tampil di depan pengantar
  (kartu, halaman artikel, RSS); bila kosong, artikel tampil biasa.
- Beranda menampilkan 3 artikel terbaru dari tiap category.

## Category

Setiap artikel punya **satu** category (wajib). Daftarnya ada di `src/data/category.json`:

| Category (nilai di artikel) | Slug | Halaman |
|---|---|---|
| Projects + Creatives | `projects-creatives` | `/category/projects-creatives` |
| Insights + Opinion | `insights-opinion` | `/category/insights-opinion` |
| Advice + Resources | `advice-resources` | `/category/advice-resources` |
| Culture + Lifestyle | `culture-lifestyle` | `/category/culture-lifestyle` |

Yang tersimpan di file artikel adalah **nama** (`category: Advice + Resources`); slug dipakai untuk alamat halaman.

Tempat category tampil, semuanya otomatis dari `category.json`: pilihan di admin, header, menu layar penuh,
footer, bilah mengambang, filter di Arsip, sitemap, RSS, dan beranda (satu pita per category berisi
3 artikel terbaru dengan tautan "Lihat semua dari …").

Halaman `/category/[slug]` memakai tampilan yang sama dengan Arsip, artikel terbaru dulu, **12 per halaman**
(halaman berikutnya di `/category/[slug]/2`; jumlahnya di `PER_HALAMAN`, `src/lib/content.ts`).
`<h1>`, title, dan meta description diambil dari `name` dan `description` category.

**Menambah category:** tambahkan satu entri di `category.json` (`id` = slug huruf kecil tanpa spasi, `name`,
`description`, `order`). Pilihan di admin, menu, beranda, dan sitemap ikut sendiri. Schema
(`src/content.config.ts`) dan admin (`keystatic.config.ts`) membaca file yang sama, jadi tidak ada kode yang perlu diubah.

**Mengganti nama:** ubah `name` di `category.json`, lalu ganti baris `category:` di **semua** artikel
yang memakainya (nilai yang tersimpan adalah nama). Build gagal dan menyebut artikel yang tertinggal.

**Mengganti slug (`id`)** mengubah alamat halaman; tambahkan pengalihan di `vercel.json`.

**Menghapus:** pindahkan dulu semua artikelnya ke category lain.

**Tautan lama `/rubrik/...`** dialihkan permanen ke `/category/...` lewat `vercel.json`
(`karya` → projects-creatives, `sudut` → insights-opinion, `bekal` → advice-resources,
`skena` → culture-lifestyle). Pengalihan hanya berlaku di Vercel, bukan di `npm run dev` atau `npm run preview`.

## Kolom SEO

Semua opsional. Grup **SEO** ada di bagian bawah panel artikel.

| Kolom | Fungsi | Kalau kosong |
|---|---|---|
| Judul SEO | Judul tab dan hasil pencarian, dipakai persis seperti ditulis (tanpa " — Nama Media"). Diperingatkan di atas 60 karakter. | Judul artikel + " — Nama Media" |
| Meta description | Cuplikan di hasil pencarian dan saat dibagikan. Diperingatkan di atas 155 karakter. | Pengantar (bila ada Kutipan jawaban: kutipan + pengantar) |
| Gambar Open Graph | Gambar saat tautan dibagikan. Ideal 1200×630. | Foto utama |
| Kata kunci utama | Masuk ke data terstruktur (`keywords`) bersama tag. Tidak tampil di halaman. | Hanya tag |
| Canonical URL | Alamat asli bila tulisan ini salinan dari situs lain. | Alamat artikel ini |
| Noindex | Minta mesin pencari tidak menampilkan halaman ini. | Boleh diindeks |

Artikel **noindex** atau yang canonical-nya ke alamat lain **tidak masuk sitemap**. Keduanya tetap
tampil di situs, pencarian internal, dan RSS.

Otomatis di semua halaman: title, meta description, canonical, Open Graph, Twitter card,
`/sitemap.xml`, `/robots.txt`, `/rss.xml`, dan data terstruktur schema.org
(Organization + WebSite di semua halaman, NewsArticle di artikel, Person di halaman penulis,
BreadcrumbList di semua halaman selain beranda dan 404).

## Mode github: admin online

Belum dikerjakan. Dengan mode ini penulis login memakai GitHub di `https://<domain>/keystatic`,
dan setiap *Save* menjadi commit di repo (Vercel lalu menerbitkannya).

**1. Buat GitHub App (di komputer)**

1. Salin `.env.example` menjadi `.env`, lalu isi dua baris ini:
   ```
   PUBLIC_KEYSTATIC_STORAGE=github
   PUBLIC_KEYSTATIC_GITHUB_REPO=alfindwiyanto304-source/websiteArtikel
   ```
2. `npm run dev`, buka http://127.0.0.1:4321/keystatic.
3. Ikuti layar pembuatan GitHub App. Di kolom *deployed URL*, isi alamat situs di Vercel.
   Login sebagai pemilik repo.
4. Saat diminta memasang App, pilih **Only select repositories** → repo ini saja.
5. Keystatic menambahkan ke `.env`: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.

**2. Periksa alamat callback**

Di GitHub → *Settings → Developer settings → GitHub Apps* → App tadi, pastikan *Callback URL* memuat:

```
https://<domain>/api/keystatic/github/oauth/callback
http://127.0.0.1:4321/api/keystatic/github/oauth/callback
```

**3. Isi di Vercel**

*Project → Settings → Environment Variables*: masukkan keenam variabel dari `.env`, lalu **Redeploy**.
Jangan pernah meng-commit `.env` (sudah diabaikan Git).

**4. Memberi akses penulis**

Tambahkan akun GitHub mereka sebagai *collaborator* repo dengan akses *Write*.

Untuk kembali menulis lokal di komputer, kosongkan `PUBLIC_KEYSTATIC_STORAGE` di `.env`.
Bila variabel di Vercel belum lengkap, admin tidak ikut di-build (ada peringatan di log build),
sehingga tidak pernah ada admin tanpa login.

## Struktur

```
astro.config.mjs        URL situs (satu-satunya tempat), kapan admin ikut di-build
keystatic.config.ts     Kolom-kolom admin
vercel.json             Pengaturan Vercel
.env.example            Daftar environment variable
src/
  config.ts             Nama media, tagline, deskripsi, gambar berbagi
  content.config.ts     Aturan isian (schema Zod); harus sejalan dengan keystatic.config.ts
  content/articles/     Satu file .md per artikel (nama file = slug)
  data/                 authors/, series/, category, kabar, kontak, studio, disiplin
  assets/               Gambar (unggahan admin masuk ke assets/articles/ dan assets/authors/)
  keystatic/            Kolom kustom admin (tanggal WIB, penghitung karakter)
  layouts/Base.astro    <head>, meta SEO, header, bilah category, menu, cari, footer
  components/           Header, BilahCategory, MenuOverlay, SearchOverlay, Footer, Card, KartuRingkas, Block, Rail, Tags, ShareLinks, dll.
  scripts/              JavaScript browser (menu, cari, progres baca, salin tautan, formulir, motion)
  lib/                  Pembaca konten, pembuat URL, data terstruktur (jsonld.ts)
  pages/                Satu file per halaman, plus rss.xml, sitemap.xml, robots.txt
  styles/global.css     Semua gaya
```

## Format file artikel

Admin menulis file seperti ini. Bisa juga dibuat atau diubah manual.

```markdown
---
title: Mural di kampung pesisir yang digambar bersama nelayan
deck: Pengantar satu atau dua kalimat.
category: Projects + Creatives   # nama persis seperti di src/data/category.json
author: dimas                # nama file di src/data/authors/
series: kota-ke-kota         # opsional, nama file di src/data/series/
tags:
  - Seni
date: '2026-12-10T09:00:00+07:00'
readingTime: 5
sponsored: false
cover:
  upload: ../../assets/articles/mural-kampung-pesisir/utama.jpg
  alt: Mural ikan di dinding dermaga
gallery: []
links: []
seo:                         # opsional
  title: Mural kampung pesisir karya warga
---

Paragraf pembuka.
```

Gambar dari URL luar memakai `src`, `width`, `height` sebagai ganti `upload`.
Kolom baru harus didaftarkan di `src/content.config.ts` **dan** `keystatic.config.ts`;
Keystatic menolak membuka file yang punya kolom tak terdaftar.

## Mengganti hal lain

| Yang diganti | Tempat |
|---|---|
| Domain / URL situs | `site` di `astro.config.mjs` (canonical, Open Graph, sitemap, robots, RSS, data terstruktur ikut) |
| Nama media | `NAMA` di `src/config.ts` |
| Teks halaman (tentang, beriklan, privasi, dll.) | `src/pages/*.astro` |
| Judul bagian beranda | `src/pages/index.astro` |
| Tagline di bawah logo | `TAGLINE_HEADER`, `src/config.ts` |
| Email `@namamedia.id` di teks halaman | cari `namamedia.id` di `src/` |

Semua nama orang, email, alamat, dan teks saat ini adalah karangan. Formulir newsletter dan kirim
karya masih demo, belum terhubung ke server.

## Deploy ke Vercel

Repo sudah tersambung ke Vercel; setiap `git push` terbit otomatis.
Preset **Astro**, perintah build `npm run build`. Halaman pembaca selalu statis; adapter Vercel
hanya dipakai untuk rute admin saat mode github aktif.

Gunakan `git push`, jangan unggah file lewat browser GitHub (folder bisa tidak ikut).

Setelah alamat atau domain pasti, ubah `site` di `astro.config.mjs`, lalu push.

## Palet & huruf

| Nama | Hex | Fungsi |
|---|---|---|
| Kertas | #F7F5F0 | latar |
| Alas | #ECE7DE | panel, alas gambar |
| Tinta | #1C1B19 | teks |
| Abu | #6B6760 | metadata |
| Aksen | #C8401E | link, hover, penanda kecil |

Huruf: **Instrument Serif** untuk judul, **Inter** untuk teks dan UI.
