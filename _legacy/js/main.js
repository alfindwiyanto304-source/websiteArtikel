/* =========================================================
   [NAMA MEDIA] — script utama (v2)
   Bisa dibuka langsung (file://) tanpa server.
   ========================================================= */
const NAMA = 'Nama Media';   // ganti dengan nama media Anda

const ICON = {
  cari: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>'
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const url = (a) => `artikel.html?id=${a.id}`;
const rubrikUrl = (k) => `arsip.html?rubrik=${k}`;
const tagUrl = (t) => `arsip.html?tag=${encodeURIComponent(t)}`;
const seriUrl = (k) => `arsip.html?seri=${k}`;
const penulisUrl = (k) => `penulis.html?id=${k}`;
const namaPenulis = (a) => (TIM[a.penulis] ? TIM[a.penulis].nama : a.penulis);
const $ = (id) => document.getElementById(id);

/* gambar dengan rasio asli (atau rasio paksa) */
const gambar = (a, ratio) =>
  `<div class="img" style="aspect-ratio:${ratio || `${a.w}/${a.h}`}"><img src="${esc(a.img)}" alt="" loading="lazy"></div>`;

const tagList = (a) => `<div class="tags">${a.tags.map((t) => `<a href="${tagUrl(t)}">${esc(t)}</a>`).join('')}</div>`;

/* tombol bagikan yang berfungsi */
function bagikan(judul, style = '') {
  const u = encodeURIComponent(location.href), t = encodeURIComponent(judul);
  return `<div class="share" style="${style}">
    <a href="#" data-salin>Salin tautan</a>
    <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="https://x.com/intent/post?text=${t}&url=${u}" target="_blank" rel="noopener">X</a>
    <a href="mailto:?subject=${t}&body=${u}">Email</a></div>`;
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-salin]');
  if (!el) return;
  e.preventDefault();
  const done = () => { const old = el.textContent; el.textContent = 'Tautan disalin'; setTimeout(() => { el.textContent = old; }, 1600); };
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
});

/* semua form newsletter (demo, belum tersambung ke layanan email) */
document.addEventListener('submit', (e) => {
  const form = e.target.closest('form.nl-form');
  if (!form) return;
  e.preventDefault();
  const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.value.trim());
  form.querySelector('.nl-msg').textContent = ok ? 'Terima kasih. (Demo: belum tersambung ke layanan email.)' : 'Alamat email belum valid.';
});

/* kartu standar */
function kartu(a, { ratio, deck = true } = {}) {
  return `
  <article class="card">
    <a href="${url(a)}" tabindex="-1" aria-hidden="true">${gambar(a, ratio)}</a>
    <div class="meta">${a.sponsor ? '<span class="sponsor">Konten Bersponsor</span> · ' : ''}${RUBRIK[a.rubrik].nama} · ${esc(a.tanggal)}</div>
    <a class="t" href="${url(a)}"><h3>${esc(a.judul)}</h3></a>
    ${deck && a.tanya ? `<p>“${esc(a.tanya)}” — ${esc(a.deck)}</p>` : deck && a.deck ? `<p>${esc(a.deck)}</p>` : ''}
    ${tagList(a)}
  </article>`;
}

/* ---------- Header, menu, cari, footer ---------- */
function renderShell() {
  $('shell-top').innerHTML = `
  <a class="sr-only" href="#konten">Lompat ke konten</a>
  <div class="utility">
    <div class="wrap">
      <a href="kirim-karya.html">Kirim karya</a>
      <a href="${seriUrl('obrolan-studio')}">Obrolan Studio</a>
      <a href="${seriUrl('talenta-baru')}">Talenta Baru 2027</a>
      <a href="newsletter.html">Newsletter</a>
      <span>Arsip kreatif Indonesia, sejak 2026</span>
    </div>
  </div>
  <header class="header" id="header">
    <div class="wrap">
      <a class="logo" href="index.html">${esc(NAMA)}<em>.</em></a>
      <div class="reading" aria-live="off"><span class="meta">Sedang membaca</span><b id="reading-title"></b></div>
      <nav class="nav" aria-label="Rubrik">
        ${Object.entries(RUBRIK).map(([k, r]) => `<a href="${rubrikUrl(k)}">${r.nama}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <button type="button" data-open="cari" aria-label="Cari">${ICON.cari}<span class="txt">Cari</span></button>
        <button type="button" data-open="menu" aria-label="Menu">${ICON.menu}<span class="txt">Menu</span></button>
      </div>
    </div>
    <div class="progress" id="progress"></div>
  </header>

  <div class="overlay menu-overlay" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="wrap">
      <div class="overlay-head"><a class="logo" href="index.html">${esc(NAMA)}<em>.</em></a><button type="button" data-close>Tutup</button></div>
      <div class="menu-grid">
        <div class="menu-rubrik"><h3 class="label">Rubrik</h3><ul>
          ${Object.entries(RUBRIK).map(([k, r]) => `<li><a href="${rubrikUrl(k)}">${r.nama}</a><span>${r.desc}</span></li>`).join('')}
        </ul></div>
        <div class="menu-list"><h3 class="label">${esc(NAMA)}</h3><ul>
          <li><a href="tentang.html">Tentang kami</a></li><li><a href="kontak.html">Kontak</a></li>
          <li><a href="beriklan.html">Beriklan</a></li><li><a href="newsletter.html">Newsletter</a></li>
          <li><a href="kirim-karya.html">Kirim karya</a></li><li><a href="arsip.html">Arsip</a></li>
        </ul></div>
        <div class="menu-list"><h3 class="label">Seri</h3><ul>
          ${Object.entries(SERI).map(([k, x]) => `<li><a href="${seriUrl(k)}">${x.nama}</a></li>`).join('')}
        </ul></div>
        <div class="menu-list"><h3 class="label">Tim redaksi</h3><ul>
          ${Object.values(TIM).map((t) => `<li><a href="${penulisUrl(t.id)}">${t.nama}</a></li>`).join('')}
        </ul></div>
        <div class="menu-list"><h3 class="label">Ikuti</h3><ul>
          ${STUDIO.sosial.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}
        </ul></div>
      </div>
    </div>
  </div>

  <div class="overlay" id="cari" role="dialog" aria-modal="true" aria-label="Pencarian">
    <div class="wrap">
      <div class="overlay-head"><span class="logo">${esc(NAMA)}<em>.</em></span><button type="button" data-close>Tutup</button></div>
      <form class="search-form" role="search" onsubmit="return false">
        <label class="sr-only" for="q">Cari di arsip</label>
        <input id="q" type="search" placeholder="Cari karya, kreator, topik…" autocomplete="off">
      </form>
      <div class="search-results"><ol class="wajib" id="hasil"></ol></div>
    </div>
  </div>`;

  $('shell-bottom').innerHTML = `
  <footer class="footer">
    <div class="wrap">
      <div class="footer-top">
        <a class="logo" href="index.html">${esc(NAMA)}<em>.</em></a>
        <div><h3 class="label">Rubrik</h3><ul>${Object.entries(RUBRIK).map(([k, r]) => `<li><a href="${rubrikUrl(k)}">${r.nama}</a></li>`).join('')}</ul></div>
        <div><h3 class="label">Tentang</h3><ul><li><a href="tentang.html">Tentang kami</a></li><li><a href="tentang.html#tim">Tim redaksi</a></li><li><a href="kirim-karya.html">Kirim karya</a></li><li><a href="halaman.html?p=karier">Karier</a></li></ul></div>
        <div><h3 class="label">Kerja sama</h3><ul><li><a href="beriklan.html">Beriklan</a></li><li><a href="newsletter.html">Newsletter</a></li><li><a href="kontak.html">Kontak</a></li></ul></div>
        <div><h3 class="label">Ikuti</h3><ul>${STUDIO.sosial.slice(0, 4).map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></div>
      </div>
      <div class="footer-bottom meta">
        <span>© <span id="tahun"></span> ${esc(NAMA)}</span>
        <span><a href="halaman.html?p=privasi">Privasi</a> · <a href="halaman.html?p=ketentuan">Ketentuan</a> · <a href="halaman.html?p=aksesibilitas">Aksesibilitas</a></span>
      </div>
    </div>
  </footer>`;
  $('tahun').textContent = new Date().getFullYear();

  /* garis bawah header saat di-scroll */
  const header = $('header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* overlay */
  let lastFocus = null;
  const open = (id) => {
    lastFocus = document.activeElement;
    const el = $(id);
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    (el.querySelector('input') || el.querySelector('[data-close]')).focus();
  };
  const closeAll = () => {
    document.querySelectorAll('.overlay.open').forEach((o) => o.classList.remove('open'));
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(b.dataset.open)));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeAll));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  /* pencarian di data lokal */
  const q = $('q'); const hasil = $('hasil');
  q.addEventListener('input', () => {
    const k = q.value.trim().toLowerCase();
    if (!k) { hasil.innerHTML = ''; return; }
    const found = ARTIKEL.filter((a) => [a.judul, a.deck, a.tags.join(' '), RUBRIK[a.rubrik].nama, namaPenulis(a)].join(' ').toLowerCase().includes(k));
    hasil.innerHTML = found.length
      ? found.map((a) => itemDaftar(a)).join('')
      : '<li class="meta" style="padding:18px 0">Tidak ada hasil untuk kata kunci itu.</li>';
  });
}

const itemDaftar = (a) => `
  <li><a href="${url(a)}">
    ${gambar(a, '1/1')}
    <span><span class="t">${esc(a.judul)}</span><span class="meta">${RUBRIK[a.rubrik].nama} · ${a.baca} menit baca</span></span>
  </a></li>`;

/* ---------- Beranda ---------- */
function renderBeranda() {
  const byRubrik = (k) => ARTIKEL.filter((a) => a.rubrik === k);
  const [utama] = ARTIKEL;

  /* tanggal di rail sorotan */
  const now = new Date();
  $('hari').textContent = now.toLocaleDateString('id-ID', { weekday: 'long' });
  $('tanggal').textContent = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });

  /* sorotan */
  $('sorotan').innerHTML = `
    <a href="${url(utama)}">
      <div class="mat"><img src="${esc(utama.img)}" alt=""></div>
      <h1>${esc(utama.judul)}</h1>
    </a>
    <p class="standfirst">${esc(utama.deck)}</p>
    <div class="meta">Oleh <a href="${penulisUrl(utama.penulis)}">${esc(namaPenulis(utama))}</a> · ${esc(utama.tanggal)} · ${utama.baca} menit baca</div>`;

  /* kabar singkat */
  $('kabar').innerHTML = KABAR.map((k) => `
    <li><a href="#">
      <span class="t">${esc(k.judul)}</span>
      <span class="meta">${esc(k.sumber)}</span>
      <span class="meta age">${esc(k.umur)}</span>
    </a></li>`).join('');

  /* terbaru: dua kolom bertingkat */
  $('terbaru').innerHTML = ARTIKEL.slice(1, 9).map((a) => kartu(a)).join('');

  /* Karya: satu besar + dua */
  const karya = byRubrik('karya').filter((a) => a.id !== utama.id && !a.sponsor);
  const [k1, k2, k3] = [karya.at(-2), karya.at(-1), karya[0]];
  $('karya-isi').innerHTML = `
    <div class="feature-row">
      <a href="${url(k1)}" tabindex="-1" aria-hidden="true">${gambar(k1, '4/3')}</a>
      <div class="txt">
        <div class="meta">${esc(k1.tanggal)}</div>
        <a href="${url(k1)}"><h3>${esc(k1.judul)}</h3></a>
        <p class="meta" style="font-size:15px">${esc(k1.deck)}</p>
        ${tagList(k1)}
      </div>
    </div>
    <div class="pair">${[k2, k3].map((a) => kartu(a)).join('')}</div>`;

  /* Sudut Pandang: daftar teks dengan gambar kecil */
  $('sudut-isi').innerHTML = `<ol class="opini">${byRubrik('sudut').map((a) => `
    <li><a href="${url(a)}">
      <div><div class="who">${esc(a.jenis || 'Tulisan')} · ${esc(namaPenulis(a))} · ${a.baca} menit baca</div><h3>${esc(a.judul)}</h3></div>
      ${gambar(a, '4/3')}
    </a></li>`).join('')}</ol>`;

  /* Bekal: kartu tanya-jawab */
  $('bekal-isi').innerHTML = `<div class="bekal">${byRubrik('bekal').map((a) => `
    <a href="${url(a)}">
      <q>${esc(a.tanya)}</q>
      <div><div class="label">${esc(a.judul)}</div><div class="meta">${esc(a.deck)}</div></div>
    </a>`).join('')}</div>`;

  /* Skena: tiga kolom */
  $('skena-isi').innerHTML = `<div class="trio">${byRubrik('skena').map((a) => kartu(a, { ratio: '4/5', deck: false })).join('')}</div>`;

  /* wajib baca */
  $('wajib').innerHTML = [...ARTIKEL].sort((a, b) => b.baca - a.baca).slice(0, 6).map(itemDaftar).join('');

}

/* ---------- Halaman artikel ---------- */
function renderArtikel() {
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  const a = ARTIKEL.find((x) => x.id === id) || ARTIKEL[0];
  const r = RUBRIK[a.rubrik];
  document.title = `${a.judul} — ${NAMA}`;

  /* foto contoh: satu di tengah teks + enam untuk galeri */
  const foto = (n, w, h) => ({ img: pic(`a${a.id}-${n}`, w, h), w, h });
  const sisip = foto('sisip', 1200, 800);
  const galeri = [[1200, 800], [1000, 1250], [1200, 800], [1200, 900], [1000, 1250], [1200, 800]]
    .map(([w, h], i) => foto(`g${i + 1}`, w, h));
  const fig = (f, cap) => `<figure>${gambar(f)}<figcaption class="meta">${cap}</figcaption></figure>`;

  $('artikel').innerHTML = `
    <div class="wrap">
      <div class="art">
        <figure class="art-hero">${gambar(a, '3/2')}</figure>

        <header class="art-head">
          <a class="label rubrik" href="${rubrikUrl(a.rubrik)}">${r.nama}</a>
          ${a.sponsor ? '<p class="sponsor-note">Konten Bersponsor</p>' : ''}
          <h1 id="judul-artikel">${esc(a.judul)}</h1>
          ${a.deck && !a.tanya ? `<p class="standfirst">${esc(a.deck)}</p>` : ''}
          ${a.tanya ? `<p class="standfirst">“${esc(a.tanya)}” — ${esc(a.deck)}</p>` : ''}
        </header>

        <div class="art-info">
          <div>
            <dl>
              <dt>Tulisan</dt><dd><a href="${penulisUrl(a.penulis)}">${esc(namaPenulis(a))}</a></dd>
              <dt>Terbit</dt><dd>${esc(a.tanggal)}</dd>
              <dt>Baca</dt><dd>${a.baca} menit</dd>
              ${a.seri ? `<dt>Seri</dt><dd><a href="${seriUrl(a.seri)}">${esc(SERI[a.seri].nama)}</a></dd>` : ''}
            </dl>
            ${bagikan(a.judul)}
          </div>
          ${tagList(a)}
        </div>

        <div class="art-text">
          <p>Ini paragraf pembuka contoh. Di halaman artikel, kolom teks sengaja dibuat lebih sempit daripada gambar (680px berbanding 960px) dan rata kiri, sehingga foto terasa melebar keluar dari teks. Ganti seluruh isi ini dengan tulisan asli dari redaksi.</p>
          <p>Kutipan narasumber cukup ditulis di dalam paragraf, seperti ini: “Saya mulai menggambar pasar karena takut tempat itu hilang sebelum sempat dicatat,” katanya. Cara ini menjaga nada tulisan tetap tenang dan tidak memotong alur baca. <a href="#">Tautan di dalam teks</a> diberi garis bawah berwarna aksen.</p>
        </div>

        <figure class="art-fig">${gambar(sisip)}<figcaption class="meta">Judul karya, tahun. © Nama kreator</figcaption></figure>

        <div class="art-text">
          <p>Paragraf berikutnya melanjutkan cerita: proses berkarya, alat yang dipakai, dan keputusan-keputusan yang membentuk hasil akhirnya. Satu atau dua gambar boleh diselipkan di tengah teks bila memang membantu cerita.</p>
          <p>Paragraf penutup bercerita tentang arah sang kreator selanjutnya, lalu mengajak pembaca melihat karyanya lebih lengkap di galeri di bawah.</p>
          <p class="penutup">Nama proyek kini bisa dilihat di <a href="#">tempat pameran</a> hingga akhir bulan.</p>
        </div>

        <div class="gallery-label"><span class="label">Galeri</span><span class="meta">Nama Kreator: Nama Proyek (© Nama Kreator, 2026)</span></div>
        <div class="gallery">${galeri.map((f, i) => fig(f, `${String(i + 1).padStart(2, '0')} / ${galeri.length}`)).join('')}</div>

        <div class="art-credit">
          <div><div class="label">Foto utama</div><p class="meta" style="font-size:14px">Nama Kreator: Nama Proyek (© Nama Kreator, 2026)</p></div>
          <div><div class="label">Bagikan</div>${bagikan(a.judul, 'margin-top:6px')}</div>
        </div>

        <aside class="art-panel" aria-label="Info lanjut dan tentang penulis">
          <div>
            <div class="label">Info lanjut</div>
            <ul><li><a href="#">situs-kreator.com</a></li><li><a href="#">instagram.com/akun-kreator</a></li></ul>
          </div>
          <div>
            <div class="label">Tentang penulis</div>
            <p class="nama"><a href="${penulisUrl(a.penulis)}" style="border:0">${esc(namaPenulis(a))}</a></p>
            <p>${esc(TIM[a.penulis] ? TIM[a.penulis].bio : '')}</p>
            <p>Ingin karyamu dimuat? Baca <a href="kirim-karya.html">panduan kirim karya</a>.</p>
          </div>
        </aside>
      </div>
    </div>`;

  /* kartu terkait: dari tag atau rubrik yang sama */
  const lain = ARTIKEL.filter((x) => x.id !== a.id);
  const terkait = [...lain.filter((x) => x.tags.some((t) => a.tags.includes(t))), ...lain.filter((x) => x.rubrik === a.rubrik), ...lain];
  const unik = [...new Map(terkait.map((x) => [x.id, x])).values()].slice(0, 4);
  $('label-terkait').textContent = a.tags[0];
  $('label-terkait').href = tagUrl(a.tags[0]);
  $('terkait').innerHTML = unik.map((x) => kartu(x)).join('');

  /* header: tampilkan judul yang sedang dibaca + garis progres */
  const header = $('header');
  $('reading-title').textContent = a.judul;
  const judul = $('judul-artikel');
  const art = $('artikel');
  const bar = $('progress');
  const update = () => {
    header.classList.toggle('is-reading', judul.getBoundingClientRect().bottom < 0);
    const total = art.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, (scrollY - art.offsetTop) / (total || 1)));
    bar.style.width = `${p * 100}%`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- Mulai ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  const page = document.body.dataset.page;
  if (page === 'beranda') renderBeranda();
  if (page === 'artikel') renderArtikel();
  if (typeof HALAMAN_RENDER !== 'undefined' && HALAMAN_RENDER[page]) HALAMAN_RENDER[page]();
});
