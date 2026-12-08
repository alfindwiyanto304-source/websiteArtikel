# Nama Media — website

Situs media kreatif, dibuat dengan [Astro](https://astro.build) sebagai situs statis.
Versi HTML lama disimpan di `_legacy/` sebagai cadangan.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install        # sekali saja
npm run dev        # server lokal di http://localhost:4321
npm run build      # cek tipe + isi, lalu hasil jadi di dist/
npm run preview    # melihat hasil build
```

Situs tidak lagi bisa dibuka dengan klik dua kali; pakai `npm run dev`.
Font (Google Fonts) dan foto contoh (picsum.photos) butuh internet.

## Struktur

```
astro.config.mjs        URL situs (satu-satunya tempat) dan pengaturan Astro
vercel.json             Pengaturan Vercel
src/
  config.ts             Nama media, tagline, deskripsi, gambar berbagi
  content.config.ts     Aturan isian (schema Zod)
  content/articles/     Satu file .md per artikel
  data/                 authors, series, rubrik, kabar, kontak, studio, disiplin (JSON)
  assets/               Gambar asli
  layouts/Base.astro    <head>, strip atas, header, menu, cari, footer
  components/           Header, MenuOverlay, SearchOverlay, Footer, Card, Block, Rail, Tags, ShareLinks, dll.
  scripts/              JavaScript browser (menu, cari, progres baca, salin tautan, formulir)
  lib/                  Pembaca konten dan pembuat URL
  pages/                Satu file per halaman, plus rss.xml, sitemap.xml, robots.txt
  styles/global.css     Semua gaya
```

## Menambah artikel

Buat file di `src/content/articles/`. **Nama file harus sama dengan `slug`.**
Slug: huruf kecil, 3–6 kata, berisi kata kunci utama, tanpa "yang", "untuk", "sebagai", "dan", "di".

Contoh `src/content/articles/mural-kampung-pesisir.md`:

```markdown
---
title: "Mural di kampung pesisir yang digambar bersama nelayan"
slug: mural-kampung-pesisir
deck: "Pengantar satu atau dua kalimat."
rubrik: karya                # karya | sudut | bekal | skena
tags: ["Seni", "Ruang"]      # tag pertama dipakai di "Lainnya dari"
author: dimas                # id di src/data/authors.json
series: kota-ke-kota         # opsional, id di src/data/series.json
date: 2026-12-10T09:00:00+07:00
readingTime: 5               # menit
sponsored: false
cover:
  src: ../../assets/mural-kampung-pesisir/utama.jpg
gallery:                     # opsional
  - src: ../../assets/mural-kampung-pesisir/01.jpg
    caption: "Dinding dermaga"
  - src: ../../assets/mural-kampung-pesisir/02.jpg
credit: "Nama Kreator: Nama Proyek (© Nama Kreator, 2026)"   # opsional
links:                       # opsional, tampil di "Info lanjut"
  - label: situs-kreator.com
    url: https://situs-kreator.com
---

Paragraf pembuka. Tautan ditulis [seperti ini](https://contoh.id).

![Deskripsi gambar](../../assets/mural-kampung-pesisir/sisip.jpg "Judul karya, tahun. © Nama kreator")

Paragraf berikutnya.

<p class="penutup">Kalimat penutup bergaya miring, boleh dengan <a href="https://contoh.id">tautan</a>.</p>
```

Kolom tambahan:

- `tanya`: **wajib untuk rubrik `bekal`**. Isinya kutipan jawaban, dan `deck` diisi peran penjawab (mis. "Art director").
- `jenis`: untuk rubrik `sudut`, mis. `Esai` atau `Wawancara`.

Gambar di badan artikel harus berdiri sendiri di satu paragraf (ada baris kosong sebelum dan
sesudahnya). Teks dalam tanda kutip setelah alamat gambar menjadi keterangannya.

### Gambar

- **Gambar sendiri:** simpan di `src/assets/`. Lebar dan tinggi dibaca otomatis, dan gambar
  diubah ke WebP (lebar maksimal 1800px) saat build. Gambar di badan artikel diproses Astro apa adanya.
- **Gambar dari URL luar:** wajib menulis `width` dan `height`:

  ```yaml
  cover:
    src: https://picsum.photos/seed/contoh/1200/800
    width: 1200
    height: 800
  ```

  Di badan artikel, rasio gambar luar hanya terbaca otomatis untuk picsum.photos. Pakai gambar lokal
  untuk artikel asli.

Isian yang salah (rubrik, penulis, seri, tipe data, nama kolom) menggagalkan `npm run build`
dengan pesan yang menyebut file dan kolomnya.

### Yang perlu diketahui

- Urutan artikel mengikuti `date`. Sorotan beranda selalu artikel terbaru.
- Tanggal di masa depan **tetap langsung terbit**; belum ada jadwal terbit atau draf.
- Blok "Karya" di beranda mengambil dua artikel Karya **terlama** dan satu **terbaru**
  (perilaku ini dibawa dari versi lama; ubah di `src/pages/index.astro` bila ingin lain).

## Mengganti hal lain

| Yang diganti | Tempat |
|---|---|
| Domain / URL situs | `site` di `astro.config.mjs` (canonical, Open Graph, sitemap, robots, RSS ikut) |
| Nama media | `NAMA` di `src/config.ts` |
| Tim, seri, kontak, alamat, kabar singkat | `src/data/*.json` |
| Teks halaman (tentang, beriklan, privasi, dll.) | `src/pages/*.astro` |
| Teks rail di beranda | `src/pages/index.astro` |
| Email `@namamedia.id` di teks halaman | cari `namamedia.id` di `src/` |

Semua nama orang, email, alamat, dan teks saat ini adalah karangan. Formulir newsletter dan kirim
karya masih demo, belum terhubung ke server.

## Deploy ke Vercel

Situs ini statis, tanpa SSR dan tanpa adapter.

**Lewat GitHub (disarankan):**

1. Buat repo kosong di GitHub, lalu:
   ```bash
   git remote add origin <alamat-repo>
   git push -u origin HEAD
   ```
2. Di [vercel.com](https://vercel.com): *Add New → Project*, pilih repo tersebut.
3. Preset terdeteksi sebagai **Astro** (build `npm run build`, output `dist`). Klik *Deploy*.
4. Setiap `git push` berikutnya terbit otomatis.

**Lewat terminal:** `npx vercel` untuk pratinjau, `npx vercel --prod` untuk produksi.

Setelah alamat atau domain pasti, ubah `site` di `astro.config.mjs`, lalu deploy ulang.

## Palet & huruf

| Nama | Hex | Fungsi |
|---|---|---|
| Kertas | #F7F5F0 | latar |
| Alas | #ECE7DE | panel, alas gambar |
| Tinta | #1C1B19 | teks |
| Abu | #6B6760 | metadata |
| Aksen | #C8401E | link, hover, penanda kecil |

Huruf: **Instrument Serif** untuk judul, **Inter** untuk teks dan UI.
