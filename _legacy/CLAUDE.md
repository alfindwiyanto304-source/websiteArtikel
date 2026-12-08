# Konteks proyek: web media kreatif

Bahasa kerja: **Bahasa Indonesia** (balas pengguna dalam bahasa Indonesia).

## Apa ini
Situs media kreatif Indonesia, terinspirasi **It's Nice That** (itsnicethat.com), tapi tampilannya
**harus terasa berbeda**, bukan tiruan. Nama media belum ditentukan; sementara dipakai "Nama Media"
(konstanta `NAMA` di `js/main.js` dan `<title>` di setiap file HTML).

Ini proyek terpisah dari DUG Press (dugpress.com). Jangan dicampur.

## Teknologi
Situs statis murni: HTML + CSS + JavaScript biasa, tanpa build tool dan tanpa framework.
Harus tetap bisa dibuka langsung dengan klik dua kali `index.html` (file://) dan dengan Live Server.
Jangan pakai ES modules (`import`/`export`) karena tidak jalan di file://. Script dimuat berurutan:
`js/data.js` → `js/main.js` → (`js/halaman.js` di halaman pendukung).

## Struktur
```
index.html        Beranda
artikel.html      Artikel (?id=)
arsip.html        Arsip + saringan (?rubrik=, ?tag=, ?seri=)
penulis.html      Profil penulis (?id=)
tentang.html, kontak.html, kirim-karya.html, beriklan.html, newsletter.html
halaman.html      Halaman teks (?p=karier|privasi|ketentuan|aksesibilitas)
css/style.css     Semua gaya
js/data.js        Data contoh: RUBRIK, SERI, TIM, ARTIKEL, KABAR, STUDIO, KONTAK
js/main.js        Header, menu, cari, footer, beranda, artikel, kartu, helper
js/halaman.js     Renderer halaman pendukung (objek HALAMAN_RENDER)
```
Header/menu/footer dirender JS ke `#shell-top` dan `#shell-bottom` (`#shell-top` memakai
`display: contents` supaya header sticky berfungsi; jangan diubah).
Halaman dipilih lewat `<body data-page="...">`.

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
- Ganti nama media dan konten contoh dengan yang asli.
- Pakai gambar sendiri: simpan di `img/`, isi `img`, `w`, `h` per artikel di `js/data.js`.
- Isi artikel masih ditulis di `renderArtikel()`; sebaiknya dipindah ke data per artikel atau ke CMS.
- Sambungkan form ke layanan email/form, lalu jadikan repo Git dan online (Netlify/Vercel/GitHub Pages).

## Cara kerja
Setelah mengubah tampilan, cek di lebar desktop (±1440px) dan ponsel (±390px).
Jaga aksesibilitas: kontras cukup, elemen interaktif bisa difokus, target sentuh ≥ 44px.
