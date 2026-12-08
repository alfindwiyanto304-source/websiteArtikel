/* =========================================================
   [NAMA MEDIA] — halaman-halaman pendukung
   Arsip, penulis, tentang, kontak, kirim karya, beriklan,
   newsletter, dan halaman teks (privasi, ketentuan, dll.)
   Semua isi di sini karangan untuk prototipe.
   ========================================================= */

const qs = (k) => new URLSearchParams(location.search).get(k);
const isi = (html) => { $('isi').innerHTML = html; };

/* kepala halaman standar: label kecil, judul serif besar, pengantar */
const kepala = (label, judul, intro = '') => `
  <header class="page-head">
    <div class="label">${label}</div>
    <h1>${judul}</h1>
    ${intro ? `<p class="intro">${intro}</p>` : ''}
  </header>`;

/* blok dengan rail kiri (sama seperti beranda) */
const blok = (judul, keterangan, konten, id = '') => `
  <section class="block"${id ? ` id="${id}"` : ''}>
    <div class="rail"><h2>${judul}</h2>${keterangan ? `<p>${keterangan}</p>` : ''}</div>
    <div>${konten}</div>
  </section>`;

const HALAMAN_RENDER = {

  /* ---------- Arsip: semua artikel, bisa disaring ---------- */
  arsip() {
    const r = qs('rubrik'), t = qs('tag'), se = qs('seri');
    let daftar = ARTIKEL, label = 'Arsip', judul = 'Semua tulisan', intro = 'Semua yang pernah kami terbitkan, dari yang terbaru.';
    if (r && RUBRIK[r]) { daftar = ARTIKEL.filter((a) => a.rubrik === r); label = 'Rubrik'; judul = RUBRIK[r].nama; intro = RUBRIK[r].desc; }
    if (se && SERI[se]) { daftar = ARTIKEL.filter((a) => a.seri === se); label = 'Seri'; judul = SERI[se].nama; intro = SERI[se].desc; }
    if (t) { daftar = ARTIKEL.filter((a) => a.tags.includes(t)); label = 'Topik'; judul = esc(t); intro = `Tulisan dengan topik ${esc(t)}.`; }
    document.title = `${judul} — ${NAMA}`;

    const filter = `
      <nav class="filter" aria-label="Saring arsip">
        <a href="arsip.html"${!r && !t && !se ? ' aria-current="page"' : ''}>Semua</a>
        ${Object.entries(RUBRIK).map(([k, x]) => `<a href="${rubrikUrl(k)}"${r === k ? ' aria-current="page"' : ''}>${x.nama}</a>`).join('')}
      </nav>
      <div class="tags filter-tags">${[...new Set(ARTIKEL.flatMap((a) => a.tags))].sort().map((x) => `<a href="${tagUrl(x)}"${t === x ? ' aria-current="page"' : ''}>${esc(x)}</a>`).join('')}</div>`;

    isi(`
      <div class="wrap">
        ${kepala(label, judul, intro)}
        ${filter}
        <p class="meta" style="margin:0 0 32px">${daftar.length} tulisan</p>
        ${daftar.length ? `<div class="stagger">${daftar.map((a) => kartu(a)).join('')}</div>` : '<p>Belum ada tulisan di sini.</p>'}
      </div>`);
  },

  /* ---------- Penulis ---------- */
  penulis() {
    const p = TIM[qs('id')] || Object.values(TIM)[0];
    const tulisan = ARTIKEL.filter((a) => a.penulis === p.id);
    document.title = `${p.nama} — ${NAMA}`;
    isi(`
      <div class="wrap">
        <header class="profil">
          <div class="img" style="aspect-ratio:4/5"><img src="${p.img}" alt="Potret ${esc(p.nama)}"></div>
          <div>
            <div class="label">${esc(p.peran)}</div>
            <h1>${esc(p.nama)}</h1>
            <p class="intro">${esc(p.bio)}</p>
            <p class="meta" style="font-size:14px"><a class="garis" href="mailto:${p.email}">${p.email}</a></p>
          </div>
        </header>
        ${blok('Tulisan', `${tulisan.length} tulisan oleh ${esc(p.nama.split(' ')[0])}.`, `<div class="stagger">${tulisan.map((a) => kartu(a)).join('')}</div>`)}
      </div>`);
  },

  /* ---------- Tentang ---------- */
  tentang() {
    isi(`
      <div class="wrap">
        <header class="page-head besar">
          <div class="label">Tentang kami</div>
          <h1>Kami mencatat karya kreatif Indonesia, satu cerita setiap hari.</h1>
        </header>
        <figure class="page-hero"><div class="img" style="aspect-ratio:21/9"><img src="${pic('tentang-studio', 1800, 770)}" alt=""></div>
          <figcaption class="meta">Ruang redaksi kami di Jakarta Selatan. Foto: Raka Mahendra</figcaption></figure>

        ${blok('Cerita kami', '', `<div class="prose">
          <p>${NAMA} dimulai pada 2026 dari satu pertanyaan sederhana: ke mana orang harus pergi untuk melihat karya kreatif terbaik dari Indonesia? Jawabannya tersebar di ratusan akun Instagram, portofolio, dan obrolan grup yang hilang dalam seminggu.</p>
          <p>Kami ingin membuat tempat yang lebih awet. Sebuah arsip yang hidup, tempat karya ilustrator, desainer, fotografer, pembuat film, arsitek, dan seniman dicatat dengan serius, ditulis dengan baik, dan bisa ditemukan lagi bertahun-tahun kemudian.</p>
          <p>Setiap hari kami menerbitkan cerita tentang karya, orang di baliknya, dan cara mereka bekerja. Kami juga menulis tentang uang, karier, dan kota, karena kerja kreatif tidak terjadi di ruang hampa.</p>
        </div>`)}

        ${blok('Yang kami pegang', '', `<ol class="prinsip">
          <li><h3>Karya dulu</h3><p>Kami memilih cerita karena karyanya layak dilihat, bukan karena siapa pembuatnya atau seberapa besar pengikutnya.</p></li>
          <li><h3>Ditulis, bukan disalin</h3><p>Setiap tulisan lahir dari percakapan dengan kreatornya. Kami tidak menerbitkan ulang siaran pers.</p></li>
          <li><h3>Dari mana saja</h3><p>Skena kreatif tidak hanya ada di Jakarta. Separuh liputan kami datang dari kota lain.</p></li>
          <li><h3>Jelas soal uang</h3><p>Konten yang dibayar mitra selalu kami beri label Konten Bersponsor, di bagian atas, tanpa kecuali.</p></li>
        </ol>`)}

        ${blok('Tim redaksi', 'Enam orang yang menulis, menyunting, memotret, dan merancang setiap halaman.', `
          <div class="tim">${Object.values(TIM).map((t) => `
            <a class="orang" href="${penulisUrl(t.id)}">
              <div class="img" style="aspect-ratio:4/5"><img src="${t.img}" alt="" loading="lazy"></div>
              <h3>${t.nama}</h3><div class="meta">${t.peran}</div>
            </a>`).join('')}</div>`, 'tim')}

        ${blok('Bekerja bersama kami', '', `
          <div class="kartu-aksi">
            <a href="kirim-karya.html"><h3>Kirim karya</h3><p>Punya proyek yang ingin diliput? Baca panduannya.</p><span>Baca panduan</span></a>
            <a href="beriklan.html"><h3>Beriklan</h3><p>Kerja sama konten, newsletter, dan acara untuk brand.</p><span>Lihat pilihan</span></a>
            <a href="halaman.html?p=karier"><h3>Karier</h3><p>Lowongan dan program magang di redaksi.</p><span>Lihat lowongan</span></a>
          </div>`)}
      </div>`);
  },

  /* ---------- Kontak (mengikuti struktur halaman Contact referensi) ---------- */
  kontak() {
    isi(`
      <div class="wrap">
        ${kepala('Kontak', 'Halo.', 'Punya pertanyaan, usulan liputan, atau ide kerja sama? Kirim email ke orang yang tepat di bawah ini, atau telepon studio untuk hal yang mendesak.')}
        <p class="prose" style="margin:-24px 0 0">Untuk mengirim karya agar dimuat di situs, baca dulu <a class="garis" href="kirim-karya.html">panduan kirim karya</a>.</p>

        ${blok('Siapa yang dihubungi', '', `<ul class="kontak">${KONTAK.map((k) => `
          <li><span class="perlu">${k.perlu}</span><span class="siapa">${k.siapa}</span><a href="mailto:${k.email}">${k.email}</a></li>`).join('')}</ul>`)}

        ${blok('Studio', '', `
          <div class="studio">
            <div class="img" style="aspect-ratio:4/3"><img src="${pic('kontak-studio', 1200, 900)}" alt="" loading="lazy"></div>
            <dl>
              <dt>Alamat</dt><dd style="white-space:pre-line">${STUDIO.alamat}</dd>
              <dt>Telepon</dt><dd><a href="tel:${STUDIO.telepon.replace(/\s/g, '')}">${STUDIO.telepon}</a></dd>
              <dt>Jam kerja</dt><dd>${STUDIO.jam}</dd>
              <dt>Media sosial</dt><dd>${STUDIO.sosial.map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ')}</dd>
            </dl>
          </div>`)}
      </div>`);
  },

  /* ---------- Kirim karya ---------- */
  kirim() {
    isi(`
      <div class="wrap">
        ${kepala('Kirim karya', 'Tunjukkan apa yang sedang kamu kerjakan.', 'Kami membaca setiap kiriman. Tidak semuanya bisa dimuat, tapi semuanya dilihat. Baca panduan singkat ini sebelum mengirim.')}

        ${blok('Yang kami cari', '', `<div class="prose">
          <p>Proyek yang selesai atau hampir selesai, dari disiplin apa pun: ilustrasi, desain grafis, fotografi, animasi, film, arsitektur, fesyen, produk, seni, dan digital. Kami paling tertarik pada karya yang punya cerita, entah tentang proses, tempat, atau orang di baliknya.</p>
          <p>Kami jarang meliput karya mahasiswa satu per satu. Untuk itu, ikuti seri <a class="garis" href="${seriUrl('talenta-baru')}">Talenta Baru</a> yang dibuka setiap pertengahan tahun.</p>
        </div>`)}

        ${blok('Cara mengirim', '', `<ol class="langkah">
          <li><h3>Siapkan 5–10 gambar</h3><p>Format JPG, sisi terpanjang minimal 2000px. Sertakan kredit foto bila bukan milikmu.</p></li>
          <li><h3>Tulis cerita singkat</h3><p>Maksimal 300 kata: apa proyeknya, untuk siapa, dan apa yang membuatnya menarik.</p></li>
          <li><h3>Isi formulir di bawah</h3><p>Sertakan tautan ke folder gambar (Google Drive, Dropbox, atau sejenisnya). Jangan kirim lampiran besar lewat email.</p></li>
          <li><h3>Tunggu kabar dari kami</h3><p>Kami membalas dalam dua minggu bila karyamu akan dimuat. Bila tidak ada kabar, karyamu tetap kami simpan untuk liputan berikutnya.</p></li>
        </ol>`)}

        ${blok('Formulir', 'Semua kolom wajib diisi.', `
          <form class="formulir" id="form-karya" novalidate>
            <div class="dua">
              <div class="field"><label for="f-nama">Nama</label><input id="f-nama" name="nama" required autocomplete="name"></div>
              <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
            </div>
            <div class="dua">
              <div class="field"><label for="f-kota">Kota</label><input id="f-kota" name="kota" required></div>
              <div class="field"><label for="f-disiplin">Disiplin</label><select id="f-disiplin" name="disiplin" required><option value="">Pilih satu</option>${DISIPLIN.map((d) => `<option>${d}</option>`).join('')}</select></div>
            </div>
            <div class="field"><label for="f-judul">Judul proyek</label><input id="f-judul" name="judul" required></div>
            <div class="field"><label for="f-link">Tautan folder gambar</label><input id="f-link" name="link" type="url" placeholder="https://" required></div>
            <div class="field"><label for="f-cerita">Cerita singkat</label><textarea id="f-cerita" name="cerita" rows="6" required></textarea></div>
            <label class="cek"><input type="checkbox" name="setuju" required> Saya pemilik karya ini atau sudah mendapat izin untuk mengirimkannya.</label>
            <div><button class="btn" type="submit">Kirim karya</button></div>
            <p class="form-msg" role="status"></p>
          </form>`)}

        ${blok('Pertanyaan umum', '', `<div class="faq">
          <details><summary>Apakah ada biaya untuk dimuat?</summary><p>Tidak. Liputan redaksi tidak pernah dibayar. Konten berbayar selalu diberi label Konten Bersponsor.</p></details>
          <details><summary>Bolehkah karya yang sudah dimuat di media lain?</summary><p>Boleh, asalkan kamu memberi tahu kami di mana dan kapan karya itu pernah terbit.</p></details>
          <details><summary>Bisakah saya mengubah tulisan setelah terbit?</summary><p>Kami memperbaiki kesalahan fakta atau kredit. Untuk perubahan lain, hubungi editor yang menulis artikelnya.</p></details>
          <details><summary>Saya agensi. Bisa mengirim karya klien?</summary><p>Bisa, selama kreator utamanya kami kenali dan bisa kami hubungi langsung.</p></details>
        </div>`)}
      </div>`);

    const form = $('form-karya');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const kosong = [...form.elements].find((el) => el.required && (el.type === 'checkbox' ? !el.checked : !el.value.trim()));
      if (kosong) { msg.textContent = 'Masih ada kolom yang belum diisi.'; kosong.focus(); return; }
      if (!form.email.checkValidity()) { msg.textContent = 'Alamat email belum valid.'; form.email.focus(); return; }
      msg.textContent = 'Terima kasih, kiriman diterima. (Demo: belum tersambung ke server.)';
      form.reset();
    });
  },

  /* ---------- Beriklan ---------- */
  beriklan() {
    const paket = [
      ['Konten bersponsor', 'Artikel yang ditulis redaksi bersama brand, dengan standar yang sama seperti liputan biasa dan label Konten Bersponsor.', 'Satu artikel di beranda, newsletter, dan Instagram'],
      ['Newsletter', 'Satu slot di Edisi Jumat, newsletter mingguan yang dibaca para pekerja kreatif setiap akhir pekan.', 'Gambar, dua kalimat, dan satu tautan'],
      ['Seri & program', 'Mendukung seri tahunan seperti Talenta Baru atau Kilas Balik, dengan nama brand sebagai pendukung.', 'Kemitraan musiman, 2–3 bulan'],
      ['Acara', 'Obrolan, lokakarya, atau pameran kecil yang dikurasi redaksi bersama brand.', 'Di studio kami atau lokasi mitra']
    ];
    isi(`
      <div class="wrap">
        ${kepala('Beriklan', 'Bicara kepada orang-orang yang membuat sesuatu.', 'Pembaca kami adalah desainer, ilustrator, fotografer, pembuat film, dan orang-orang yang mempekerjakan mereka. Kami bekerja dengan brand yang ingin hadir di tengah mereka dengan cara yang pantas.')}
        ${blok('Pilihan kerja sama', 'Semua bisa digabung dan disesuaikan.', `<div class="paket">${paket.map(([j, d, f]) => `
          <div><h3>${j}</h3><p>${d}</p><div class="meta">${f}</div></div>`).join('')}</div>`)}
        ${blok('Yang kami jaga', '', `<div class="prose">
          <p>Konten berbayar selalu diberi label di bagian atas dan tidak pernah disamarkan sebagai liputan redaksi. Redaksi berhak menolak kerja sama yang tidak sesuai dengan pembaca kami.</p>
          <p>Kami tidak memasang iklan pop-up, video yang berputar sendiri, atau pelacak pihak ketiga yang mengganggu pembaca.</p>
        </div>`)}
        ${blok('Mulai bicara', '', `
          <div class="kartu-aksi satu">
            <a href="mailto:mitra@namamedia.id"><h3>mitra@namamedia.id</h3><p>Ceritakan brand, tujuan, dan waktu yang kamu bayangkan. Kami akan membalas dengan media kit dan pilihan yang cocok dalam tiga hari kerja.</p><span>Kirim email</span></a>
          </div>`)}
      </div>`);
  },

  /* ---------- Newsletter ---------- */
  newsletter() {
    const nl = [
      ['Edisi Jumat', 'Setiap Jumat pagi', 'Lima karya terbaik pekan ini, satu esai pilihan, dan satu hal kecil yang membuat kami tersenyum.', true],
      ['Lowongan Kreatif', 'Dua minggu sekali', 'Lowongan kerja, magang, residensi, dan panggilan terbuka dari studio, agensi, dan lembaga seni.', false],
      ['Undangan Acara', 'Sesekali', 'Undangan pertama untuk Obrolan Studio, lokakarya, dan pameran yang kami selenggarakan.', false]
    ];
    isi(`
      <div class="wrap">
        ${kepala('Newsletter', 'Arsip kreatif, langsung ke inbox.', 'Tiga newsletter gratis. Pilih yang kamu mau, berhenti kapan saja.')}
        <form class="nl-form nl-halaman" novalidate>
          <div class="nl-pilih">${nl.map(([j, w, d, on]) => `
            <label class="nl-kartu"><input type="checkbox"${on ? ' checked' : ''}>
              <span><b>${j}</b><span class="meta">${w}</span><span class="d">${d}</span></span></label>`).join('')}</div>
          <div class="nl-field">
            <label class="sr-only" for="nl-email">Alamat email</label>
            <input id="nl-email" name="email" type="email" placeholder="Alamat email" required>
            <button type="submit">Langganan</button>
          </div>
          <p class="nl-msg" role="status"></p>
          <p class="meta">Kami tidak pernah membagikan alamat email kepada pihak lain. Baca <a class="garis" href="halaman.html?p=privasi">kebijakan privasi</a>.</p>
        </form>
      </div>`);
  },

  /* ---------- Halaman teks: privasi, ketentuan, aksesibilitas, karier ---------- */
  halaman() {
    const P = {
      karier: ['Karier', 'Bekerja di ' + NAMA, `
        <p>Kami tim kecil yang bekerja dekat satu sama lain. Kami mencari orang yang penasaran, teliti, dan senang menulis tentang karya orang lain.</p>
        <h2>Lowongan saat ini</h2>
        <ul class="lowongan">
          <li><b>Penulis Karya</b><span class="meta">Penuh waktu · Jakarta</span></li>
          <li><b>Editor Media Sosial</b><span class="meta">Penuh waktu · Jakarta / jarak jauh</span></li>
          <li><b>Magang Redaksi</b><span class="meta">6 bulan · dibuka setiap Januari dan Juli</span></li>
        </ul>
        <p>Kirim CV, tiga contoh tulisan, dan satu paragraf tentang karya yang paling ingin kamu liput ke <a href="mailto:karier@namamedia.id">karier@namamedia.id</a>.</p>`],
      privasi: ['Kebijakan', 'Privasi', `
        <p>Halaman ini menjelaskan data apa yang kami kumpulkan saat kamu membaca ${NAMA}, dan bagaimana kami menggunakannya. Ini teks contoh; ganti dengan kebijakan privasi resmi yang disusun bersama penasihat hukum.</p>
        <h2>Data yang kami kumpulkan</h2>
        <p>Alamat email bila kamu berlangganan newsletter, data yang kamu isi di formulir kirim karya, dan statistik kunjungan anonim untuk memahami tulisan mana yang dibaca.</p>
        <h2>Cara kami menggunakannya</h2>
        <p>Untuk mengirim newsletter yang kamu pilih, membalas kiriman karya, dan memperbaiki situs. Kami tidak menjual atau membagikan data pribadi kepada pihak lain.</p>
        <h2>Hak kamu</h2>
        <p>Kamu bisa berhenti berlangganan kapan saja lewat tautan di setiap newsletter, atau meminta data kamu dihapus lewat <a href="mailto:halo@namamedia.id">halo@namamedia.id</a>.</p>`],
      ketentuan: ['Kebijakan', 'Ketentuan penggunaan', `
        <p>Ini teks contoh; ganti dengan ketentuan resmi.</p>
        <h2>Hak cipta</h2>
        <p>Tulisan di situs ini milik ${NAMA}. Gambar karya tetap milik kreatornya masing-masing dan ditampilkan dengan izin. Mengutip boleh, asalkan menyebut sumber dan menautkan ke artikel aslinya.</p>
        <h2>Konten bersponsor</h2>
        <p>Konten yang dibayar mitra selalu diberi label Konten Bersponsor di bagian atas artikel.</p>
        <h2>Koreksi</h2>
        <p>Bila menemukan kesalahan fakta atau kredit, kabari kami di <a href="mailto:halo@namamedia.id">halo@namamedia.id</a>. Koreksi dicatat di bagian bawah artikel.</p>`],
      aksesibilitas: ['Kebijakan', 'Aksesibilitas', `
        <p>Kami ingin ${NAMA} bisa dibaca semua orang. Situs ini dibuat dengan kontras warna yang cukup, ukuran huruf yang lega, dan bisa dijelajahi dengan papan ketik.</p>
        <h2>Yang masih kami kerjakan</h2>
        <p>Teks alternatif untuk semua gambar karya, serta transkrip untuk video. Bila menemukan bagian yang sulit diakses, kabari kami di <a href="mailto:halo@namamedia.id">halo@namamedia.id</a>.</p>`]
    };
    const [label, judul, html] = P[qs('p')] || P.karier;
    document.title = `${judul} — ${NAMA}`;
    isi(`<div class="wrap">${kepala(label, judul)}<div class="prose teks-panjang">${html}</div></div>`);
  }
};
