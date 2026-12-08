/* =========================================================
   KONTEN CONTOH (dummy) — semua nama, judul, teks, email, dan
   foto di sini karangan untuk prototipe. Ganti dengan data asli.
   Foto contoh diambil dari picsum.photos (butuh internet).

   img   : path/URL gambar. Untuk gambar sendiri: "img/nama.jpg"
   w, h  : ukuran asli gambar (dipakai untuk rasio tampilan)
   ========================================================= */

const pic = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const RUBRIK = {
  karya: { nama: 'Karya',         desc: 'Proyek dan kreator: ilustrasi, desain grafis, fotografi, film, arsitektur.' },
  sudut: { nama: 'Sudut Pandang', desc: 'Esai, opini, dan wawancara panjang tentang arah industri kreatif.' },
  bekal: { nama: 'Bekal',         desc: 'Tanya-jawab karier dan sumber daya untuk pekerja kreatif.' },
  skena: { nama: 'Skena',         desc: 'Acara, komunitas, ruang, dan budaya di sekitar dunia kreatif.' }
};

/* Seri: rangkaian tulisan dengan format tetap */
const SERI = {
  'obrolan-studio': { nama: 'Obrolan Studio',     desc: 'Kami mampir ke studio, duduk sebentar, dan bertanya hal-hal yang jarang ditanyakan.' },
  'kota-ke-kota':   { nama: 'Dari Kota ke Kota',  desc: 'Peta kecil skena kreatif di kota-kota di luar Jakarta, ditulis oleh warganya sendiri.' },
  'tamu':           { nama: 'Penulis Tamu',       desc: 'Satu esai setiap bulan dari praktisi yang kami undang menulis.' },
  'talenta-baru':   { nama: 'Talenta Baru 2027',  desc: 'Daftar kreator muda yang patut diikuti tahun depan, dipilih bersama kurator tamu.' },
  'kilas-balik':    { nama: 'Kilas Balik 2026',   desc: 'Karya, peristiwa, dan percakapan yang paling membekas sepanjang tahun ini.' }
};

/* Tim redaksi (nama karangan) */
const TIM = {
  'sekar':  { nama: 'Sekar Ayuningtyas', peran: 'Pemimpin Redaksi', email: 'sekar@namamedia.id',
              bio: 'Sekar memimpin redaksi sejak media ini berdiri. Sebelumnya ia sepuluh tahun menulis tentang desain dan budaya visual untuk majalah dan penerbit buku.' },
  'bima':   { nama: 'Bima Prasetya', peran: 'Editor Karya', email: 'bima@namamedia.id',
              bio: 'Bima mengurus rubrik Karya dan membaca hampir semua kiriman yang masuk. Ia punya kelemahan pada poster cetak sablon dan papan nama toko lama.' },
  'laras':  { nama: 'Laras Wulandari', peran: 'Editor Sudut Pandang', email: 'laras@namamedia.id',
              bio: 'Laras menyunting esai dan wawancara panjang. Ia tertarik pada hubungan antara kerja kreatif, uang, dan kota.' },
  'dimas':  { nama: 'Dimas Anggara', peran: 'Penulis', email: 'dimas@namamedia.id',
              bio: 'Dimas menulis tentang fotografi, film, dan arsip. Ia juga mengelola seri Dari Kota ke Kota.' },
  'nadia':  { nama: 'Nadia Rahma', peran: 'Penulis', email: 'nadia@namamedia.id',
              bio: 'Nadia menulis tentang ilustrasi, buku, dan komunitas. Ia yang paling sering pulang dari pasar zine dengan tas penuh.' },
  'raka':   { nama: 'Raka Mahendra', peran: 'Desainer & Fotografer', email: 'raka@namamedia.id',
              bio: 'Raka merancang tampilan situs dan memotret sebagian besar liputan studio kami.' }
};

const DISIPLIN = ['Ilustrasi', 'Desain Grafis', 'Fotografi', 'Animasi', 'Film', 'Arsitektur', 'Seni', 'Fesyen', 'Produk', 'Digital', 'Periklanan', 'Publikasi', 'Musik', 'Acara'];

const ARTIKEL = [
  { id: 1, rubrik: 'karya', tags: ['Ilustrasi', 'Buku'], penulis: 'nadia', seri: 'obrolan-studio', tanggal: '5 Desember 2026', baca: 6, w: 1200, h: 1500,
    judul: 'Seorang ilustrator menggambar ulang pasar tradisional sebagai arsip visual kota',
    deck: 'Selama dua tahun, ia mencatat lapak, pedagang, dan bunyi pasar dalam buku sketsa yang kini terbit sebagai buku.' },
  { id: 2, rubrik: 'karya', tags: ['Desain Grafis', 'Branding'], penulis: 'bima', tanggal: '5 Desember 2026', baca: 4, w: 1200, h: 800,
    judul: 'Identitas yang berubah setiap hari untuk sebuah festival film independen',
    deck: 'Studio di balik proyek ini menjelaskan sistem logo yang tumbuh mengikuti jadwal pemutaran.' },
  { id: 3, rubrik: 'sudut', tags: ['Publikasi', 'Zine'], penulis: 'laras', jenis: 'Esai', seri: 'tamu', tanggal: '4 Desember 2026', baca: 9, w: 1200, h: 900,
    judul: 'Kenapa zine cetak justru kembali di tengah banjir konten digital?',
    deck: 'Tentang kerinduan pada benda yang bisa dipegang, dipinjamkan, dan disimpan.' },
  { id: 4, rubrik: 'karya', tags: ['Fotografi', 'Dokumenter'], penulis: 'dimas', tanggal: '4 Desember 2026', baca: 5, w: 1000, h: 1250,
    judul: 'Seri foto tentang rumah-rumah yang menunggu digusur',
    deck: 'Ruang tamu, dapur, dan benda-benda yang tertinggal, direkam dengan cahaya sore.' },
  { id: 5, rubrik: 'bekal', tags: ['Karier'], penulis: 'laras', tanggal: '3 Desember 2026', baca: 7, w: 1200, h: 900,
    judul: 'Bagaimana menyusun portofolio pertama tanpa pengalaman klien?',
    deck: 'Art director', tanya: 'Kerjakan brief buatanmu sendiri, tapi perlakukan seperti proyek sungguhan.' },
  { id: 6, rubrik: 'skena', tags: ['Acara', 'Zine'], penulis: 'nadia', seri: 'kota-ke-kota', tanggal: '3 Desember 2026', baca: 3, w: 1200, h: 1200,
    judul: 'Pasar zine akhir pekan mempertemukan seratus penerbit kecil',
    deck: 'Jadwal, lokasi, dan meja-meja yang layak didatangi.' },
  { id: 7, rubrik: 'karya', tags: ['Animasi'], penulis: 'bima', tanggal: '2 Desember 2026', baca: 5, w: 1200, h: 675, sponsor: true,
    judul: 'Film animasi pendek yang dibuat dari ribuan potongan kertas',
    deck: 'Konten ini dibuat bersama mitra. Proses produksinya memakan waktu delapan bulan.' },
  { id: 8, rubrik: 'sudut', tags: ['Periklanan'], penulis: 'laras', jenis: 'Wawancara', tanggal: '2 Desember 2026', baca: 8, w: 1200, h: 900,
    judul: 'Apakah kampanye iklan masih butuh wajah selebritas?',
    deck: 'Tiga creative director bicara soal arah iklan lokal.' },
  { id: 9, rubrik: 'bekal', tags: ['Freelance', 'Karier'], penulis: 'sekar', tanggal: '1 Desember 2026', baca: 6, w: 1200, h: 900,
    judul: 'Bagaimana menentukan tarif freelance pertama?',
    deck: 'Desainer lepas', tanya: 'Hitung biaya hidupmu dulu, baru jam kerja, baru nilai karyanya.' },
  { id: 10, rubrik: 'skena', tags: ['Musik', 'Sampul Album'], penulis: 'dimas', seri: 'kilas-balik', tanggal: '1 Desember 2026', baca: 4, w: 1000, h: 1000,
    judul: 'Sampul album lokal terbaik tahun ini, pilihan redaksi',
    deck: 'Dari kolase tangan sampai tipografi eksperimental.' },
  { id: 11, rubrik: 'sudut', tags: ['Seni', 'Ruang'], penulis: 'sekar', jenis: 'Esai', tanggal: '30 November 2026', baca: 10, w: 1200, h: 900,
    judul: 'Ruang seni alternatif dan masa depan galeri kecil',
    deck: 'Bagaimana kolektif bertahan tanpa dana besar.' },
  { id: 12, rubrik: 'bekal', tags: ['Fotografi', 'Karier'], penulis: 'raka', tanggal: '29 November 2026', baca: 5, w: 1200, h: 900,
    judul: 'Apa yang membuat seorang fotografer bisa konsisten berkarya?',
    deck: 'Fotografer', tanya: 'Bukan soal alat. Buat rutinitas kecil yang bisa kamu ulang setiap minggu.' },
  { id: 13, rubrik: 'skena', tags: ['Kuliner', 'Ruang'], penulis: 'dimas', seri: 'kota-ke-kota', tanggal: '28 November 2026', baca: 4, w: 1200, h: 900,
    judul: 'Kedai kopi yang berubah jadi galeri setiap Jumat malam',
    deck: 'Ruang ngopi yang tiap minggu menggantung karya baru.' },
  { id: 14, rubrik: 'karya', tags: ['Tipografi', 'Poster'], penulis: 'bima', seri: 'talenta-baru', tanggal: '27 November 2026', baca: 5, w: 1000, h: 1400,
    judul: 'Huruf-huruf dari papan nama toko lama dijadikan keluarga font',
    deck: 'Seorang desainer huruf memotret ratusan papan nama, lalu menggambarnya ulang.' },
  { id: 15, rubrik: 'karya', tags: ['Arsitektur'], penulis: 'raka', seri: 'obrolan-studio', tanggal: '26 November 2026', baca: 6, w: 1200, h: 800,
    judul: 'Rumah bambu yang dirancang bersama warga desanya',
    deck: 'Proses desain partisipatif yang memakan waktu setahun penuh.' }
];

/* Kabar singkat: tautan ke berita di luar situs (contoh) */
const KABAR = [
  { judul: 'Museum seni rupa membuka program residensi untuk ilustrator muda', sumber: 'Rilis pers', umur: '3 j' },
  { judul: 'Festival desain tahunan umumkan tema dan tanggal penyelenggaraan', sumber: 'Situs festival', umur: '6 j' },
  { judul: 'Studio animasi lokal raih penghargaan di festival luar negeri', sumber: 'Media mitra', umur: '1 h' },
  { judul: 'Arsip majalah lama didigitalisasi dan bisa diakses gratis', sumber: 'Perpustakaan', umur: '1 h' },
  { judul: 'Kolektif foto buka kelas cetak kamar gelap bulan depan', sumber: 'Instagram kolektif', umur: '2 h' },
  { judul: 'Pameran poster film klasik digelar di bekas gedung bioskop', sumber: 'Media mitra', umur: '2 h' }
];

/* Kontak & alamat (karangan) */
const STUDIO = {
  alamat: 'Jl. Contoh Raya No. 12, Lantai 2\nKebayoran Baru, Jakarta Selatan 12160',
  telepon: '+62 21 0000 0000',
  jam: 'Senin–Jumat, 10.00–18.00 WIB',
  sosial: [['Instagram', '#'], ['TikTok', '#'], ['YouTube', '#'], ['LinkedIn', '#'], ['X', '#'], ['Pinterest', '#']]
};

const KONTAK = [
  { perlu: 'Kirim karya & usulan liputan', siapa: 'Bima Prasetya', email: 'karya@namamedia.id' },
  { perlu: 'Esai, opini & penulis tamu', siapa: 'Laras Wulandari', email: 'laras@namamedia.id' },
  { perlu: 'Iklan & kemitraan', siapa: 'Tim Kemitraan', email: 'mitra@namamedia.id' },
  { perlu: 'Acara & undangan pers', siapa: 'Nadia Rahma', email: 'acara@namamedia.id' },
  { perlu: 'Karier & magang', siapa: 'Sekar Ayuningtyas', email: 'karier@namamedia.id' },
  { perlu: 'Hal lain', siapa: 'Redaksi', email: 'halo@namamedia.id' }
];

/* lengkapi data: url gambar */
ARTIKEL.forEach((a) => { a.img = a.img || pic(`media-${a.id}`, a.w, a.h); });
Object.entries(TIM).forEach(([k, t]) => { t.id = k; t.img = pic(`tim-${k}`, 600, 750); });
