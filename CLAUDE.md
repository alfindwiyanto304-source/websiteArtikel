# Konteks proyek: web media kreatif

Bahasa kerja: **Bahasa Indonesia** (balas pengguna dalam bahasa Indonesia).

## Apa ini
Situs media kreatif Indonesia, terinspirasi **It's Nice That** (itsnicethat.com), tapi tampilannya
**harus terasa berbeda**, bukan tiruan. Nama media belum ditentukan; sementara dipakai "Nama Media"
(`NAMA` di `src/config.ts`).

Ini proyek terpisah dari DUG Press (dugpress.com). Jangan dicampur.

## Teknologi
Astro 7 (situs statis, TypeScript strict), tanpa Tailwind atau library UI. Deploy ke Vercel.
Perintah: `npm run dev`, `npm run build` (menjalankan `astro check` dulu), `npm run preview`.
`_legacy/` berisi versi HTML lama sebagai cadangan dan acuan tampilan; jangan diubah atau dihapus.

## Struktur
```
src/content/articles/   Artikel (.md, nama file = slug)
src/data/               Data JSON: authors, series, rubrik, kabar, kontak, studio, disiplin
src/content.config.ts   Schema Zod semua isi
src/layouts/Base.astro  head, strip atas, header, menu, cari, footer
src/components/         Komponen
src/scripts/            JavaScript browser (hanya untuk yang interaktif)
src/lib/                content.ts (pembaca konten), url.ts (pembuat URL)
src/pages/              Halaman + rss.xml, sitemap.xml, robots.txt
src/styles/global.css   Semua gaya
```

## Hal yang perlu dijaga
- URL situs hanya di `site` pada `astro.config.mjs`. URL tanpa garis miring di akhir.
- Link internal dibuat lewat `src/lib/url.ts`.
- `#shell-top` memakai `display: contents` supaya header sticky berfungsi; jangan diubah.
- `compressHTML: true` disengaja: mode bawaan menghapus spasi antar elemen dan menggeser tata letak.
- Markdown memakai prosesor Sätteri bawaan; penataan badan artikel ada di `ArticleBody.astro`.
- Slug artikel: huruf kecil, 3–6 kata, kata kunci utama, tanpa "yang", "untuk", "sebagai", "dan", "di".
- Cara menambah artikel ada di README.md.

## Arah desain (sudah disetujui pengguna; jangan diubah tanpa diminta)
- **Editorial dan tenang.** Ruang kosong lega, gambar jadi pusat perhatian, tanpa bingkai,
  bayangan, atau tekstur dekoratif.
- **Huruf:** judul memakai **Instrument Serif** bobot regular; teks dan UI memakai **Inter**.
  Ini sengaja kebalikan dari It's Nice That (mereka sans untuk judul, serif untuk teks).
- **Warna:** kertas `#F7F5F0`, alas `#ECE7DE`, tinta `#1C1B19`, abu `#6B6760`, garis `#D9D4CA`,
  satu aksen merah bata `#C8401E`. Tidak ada warna pastel per kategori.
- **Tag** berupa teks kecil biasa, bukan chip.
- **Rail kiri:** setiap section punya kolom label di kiri yang sticky (`.block` + `.rail`).
- **Tiap rubrik punya layout sendiri** di beranda: Karya (1 besar + 2), Sudut Pandang (daftar teks +
  gambar kecil), Bekal (kartu kutipan tanya-jawab), Skena (3 kolom potret).
- **Halaman artikel** mengikuti ritme artikel It's Nice That: foto utama dulu, lalu judul, pengantar,
  info 2 kolom (penulis/tanggal/baca/seri + tag), teks 680px rata kiri di kolom 960px yang di tengah,
  kutipan di dalam paragraf, galeri dikumpulkan di akhir, kredit + bagikan, panel "Info lanjut +
  Tentang penulis", lalu "Lainnya dari [tag]". Header menampilkan "Sedang membaca" + garis progres.
- **Menu layar penuh** gelap (warna tinta) dengan 5 kolom: Rubrik, Nama Media, Seri, Tim redaksi, Ikuti.

### Yang harus DIHINDARI (pengguna menyebut versi awal "AI slop")
Garis tebal dan bayangan offset di semua elemen, label huruf kapital mono di mana-mana, nomor rubrik
raksasa, pita warna penuh, tekstur halftone sebagai gambar, gradien, emoji, grid padat 3 kolom
selebar layar. Ikuti bobot huruf ringan dan ruang kosong yang lega.

## Konten
Semua isi adalah **karangan/contoh**: judul artikel, nama tim redaksi, email @namamedia.id, alamat,
telepon. Foto contoh dari picsum.photos (butuh internet). Formulir kirim karya dan newsletter masih
demo dan belum terhubung ke server.

## Kemungkinan langkah berikutnya
- Ganti nama media dan konten contoh dengan yang asli; pakai gambar sendiri di `src/assets/`.
- Sambungkan formulir ke layanan email/form.
- Push ke GitHub dan deploy ke Vercel (belum dilakukan).
- Bila dibutuhkan: draf / jadwal terbit untuk artikel.

## Cara kerja
Setelah mengubah tampilan, cek di lebar desktop (±1440px) dan ponsel (±390px).
Jaga aksesibilitas: kontras cukup, elemen interaktif bisa difokus, target sentuh ≥ 44px.
