# Nama Media — website (versi lokal, v2)

Situs statis HTML + CSS + JavaScript. Tidak perlu install apa pun.

## Cara membuka
- Klik dua kali `index.html`, maka situs terbuka di browser.
- Atau di VS Code / Antigravity: ekstensi **Live Server** → klik kanan `index.html` → *Open with Live Server*.
- Font (Google Fonts) dan foto contoh (picsum.photos) butuh internet.

## Struktur
```
index.html        Beranda
artikel.html      Halaman artikel (artikel.html?id=1, ?id=2, dst.)
arsip.html        Arsip + saringan (?rubrik=karya, ?tag=Zine, ?seri=obrolan-studio)
penulis.html      Profil penulis (?id=bima)
tentang.html      Tentang kami + tim redaksi
kontak.html       Kontak per keperluan + alamat studio
kirim-karya.html  Panduan + formulir kirim karya + tanya-jawab
beriklan.html     Pilihan kerja sama untuk brand
newsletter.html   Tiga newsletter + formulir langganan
halaman.html      Halaman teks (?p=karier, privasi, ketentuan, aksesibilitas)
css/style.css     Warna, huruf, layout, responsif
js/data.js        KONTEN CONTOH: artikel, rubrik, seri, tim, kontak, alamat
js/main.js        Header, menu, pencarian, footer, beranda, artikel
js/halaman.js     Isi halaman-halaman pendukung di atas
```

Semua nama orang, email, alamat, dan teks di halaman pendukung adalah karangan.
Ubah di `js/data.js` (tim, kontak, alamat) dan `js/halaman.js` (teks halaman).

## Susunan beranda
1. Sorotan: satu artikel utama, gambar di atas alas abu-abu hangat
2. Kabar singkat: daftar teks dua kolom (berita dari luar)
3. Terbaru: grid dua kolom bertingkat, gambar dengan rasio asli
4. Promo "Kirim karya"
5. Empat rubrik, masing-masing dengan layout sendiri:
   - **Karya**: satu besar + dua kartu
   - **Sudut Pandang**: daftar judul besar + gambar kecil
   - **Bekal**: kartu kutipan tanya-jawab
   - **Skena**: tiga kolom potret
6. Wajib baca, newsletter, footer

Setiap section punya kolom label di kiri yang menempel saat di-scroll.

## Yang perlu diganti
1. **Nama media**: konstanta `NAMA` di `js/main.js`, dan `<title>` di kedua file HTML.
2. **Artikel**: semua isi `js/data.js` adalah contoh. Ganti dengan artikel asli.
3. **Gambar**: simpan di folder `img/`, lalu isi `img: "img/nama-file.jpg"` serta `w` dan `h` (ukuran asli gambar) di tiap artikel.
4. **Newsletter**: form masih demo, belum terhubung ke layanan email.

## Palet & huruf
| Nama | Hex | Fungsi |
|---|---|---|
| Kertas | #F7F5F0 | latar |
| Alas | #ECE7DE | panel, alas gambar |
| Tinta | #1C1B19 | teks |
| Abu | #6B6760 | metadata |
| Aksen | #C8401E | link, hover, penanda kecil |

Huruf: **Instrument Serif** untuk judul, **Inter** untuk teks dan UI.
