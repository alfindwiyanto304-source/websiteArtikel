/*
 * Gerak halus di semua halaman:
 * - [data-reveal]: muncul (fade + naik sedikit) saat masuk layar, berurutan bila beberapa sekaligus
 * - [data-parallax]: gambar/video di dalamnya bergeser lebih lambat dari halaman
 * - [data-video]: video tanpa suara diputar saat terlihat, dijeda saat keluar layar; ada tombol jeda
 * - video[data-lazy]: data video baru dimuat saat mendekati layar
 * - [data-slider]: slider Kabar singkat (panah, titik halaman, kartu di tepi memudar)
 * - .bilah: turun keluar layar saat menggulir ke bawah, kembali saat menggulir ke atas
 * Pengguna yang memilih "kurangi gerakan" di sistemnya tidak mendapat animasi, paralaks, atau autoplay.
 * Kelas html.js-motion dipasang oleh skrip kecil di <head> (Base.astro) agar tidak ada kedipan.
 */
export {};

const root = document.documentElement;
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('motion-siap');

/* ---------- Muncul saat di-scroll ---------- */
const reveal = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
if (!root.classList.contains('js-motion') || !('IntersectionObserver' in window)) {
  reveal.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
          el.classList.add('is-in');
          el.addEventListener('transitionend', () => (el.style.transitionDelay = ''), { once: true });
          io.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  reveal.forEach((el) => io.observe(el));
}

/* ---------- Paralaks ---------- */
const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
if (parallax.length && !tenang) {
  let antre = false;
  const geser = () => {
    antre = false;
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      // jarak titik tengah elemen ke tengah layar, dibatasi 5% tinggi (gambar diperbesar 1.1x)
      const d = r.top + r.height / 2 - innerHeight / 2;
      const batas = r.height * 0.05;
      el.style.setProperty('--py', `${Math.max(-batas, Math.min(batas, d * -0.08)).toFixed(1)}px`);
    }
  };
  const minta = () => {
    if (!antre) (antre = true), requestAnimationFrame(geser);
  };
  parallax.forEach((el) => el.classList.add('parallax-aktif'));
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  geser();
}

/* ---------- Video otomatis ---------- */
document.querySelectorAll<HTMLElement>('[data-video]').forEach((box) => {
  const video = box.querySelector<HTMLVideoElement>('video[data-auto]');
  const tombol = box.querySelector<HTMLButtonElement>('[data-video-tombol]');
  if (!video) return;
  video.muted = true;
  // dijeda oleh pengguna = jangan diputar lagi otomatis
  let dijeda = tenang;
  let terlihat = false;

  const tampil = () => {
    const main = !video.paused;
    tombol?.setAttribute('aria-label', main ? 'Jeda video' : 'Putar video');
    tombol?.classList.toggle('is-jeda', !main);
  };
  const putar = () => video.play().catch(() => tampil());

  video.addEventListener('play', tampil);
  video.addEventListener('pause', tampil);
  if (tombol) {
    tombol.hidden = false;
    tombol.addEventListener('click', () => {
      if (video.paused) (dijeda = false), putar();
      else (dijeda = true), video.pause();
    });
  }
  tampil();

  new IntersectionObserver(
    ([e]) => {
      terlihat = e!.isIntersecting;
      if (terlihat && !dijeda) putar();
      else if (!terlihat) video.pause();
    },
    { threshold: 0.25 },
  ).observe(video);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (terlihat && !dijeda) putar();
  });
});

/* ---------- Video sisipan: muat data saat mendekati layar ---------- */
const lazy = [...document.querySelectorAll<HTMLVideoElement>('video[data-lazy]')];
if (lazy.length) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLVideoElement).preload = 'metadata';
        io.unobserve(e.target);
      }),
    { rootMargin: '400px 0px' },
  );
  lazy.forEach((v) => io.observe(v));
}

/* ---------- Slider ---------- */
document.querySelectorAll<HTMLElement>('[data-slider]').forEach((box) => {
  const track = box.querySelector<HTMLElement>('[data-slider-track]')!;
  const nav = box.querySelector<HTMLElement>('.slider-nav');
  const dots = box.querySelector<HTMLElement>('.slider-dots');
  const items = [...track.children] as HTMLElement[];
  const [prev, next] = [...(nav?.querySelectorAll<HTMLButtonElement>('[data-arah]') ?? [])];
  if (items.length < 2) return;

  box.classList.add('slider-aktif');
  let perHalaman = 1;
  let langkah = 1;
  let jumlah = 1;

  const maks = () => track.scrollWidth - track.clientWidth;
  const aktif = () => (track.scrollLeft >= maks() - 2 ? jumlah - 1 : Math.round(track.scrollLeft / langkah));
  const ke = (i: number) => track.scrollTo({ left: Math.min(i * langkah, maks()), behavior: tenang ? 'auto' : 'smooth' });

  const segarkan = () => {
    const a = aktif();
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= maks() - 2;
    dots?.querySelectorAll('button').forEach((b, i) => (i === a ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };

  const ukur = () => {
    const w = items[0]!.getBoundingClientRect().width;
    perHalaman = Math.max(1, Math.floor((track.clientWidth + 2) / w));
    langkah = perHalaman * w;
    jumlah = Math.ceil(items.length / perHalaman);
    const muat = jumlah > 1;
    if (nav) nav.hidden = !muat;
    if (dots) {
      dots.hidden = !muat;
      dots.replaceChildren(
        ...Array.from({ length: jumlah }, (_, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Halaman ${i + 1} dari ${jumlah}`);
          b.addEventListener('click', () => ke(i));
          return b;
        }),
      );
    }
    segarkan();
  };

  prev?.addEventListener('click', () => ke(aktif() - 1));
  next?.addEventListener('click', () => ke(aktif() + 1));

  let antre = false;
  track.addEventListener('scroll', () => {
    if (!antre) (antre = true), requestAnimationFrame(() => ((antre = false), segarkan()));
  }, { passive: true });
  new ResizeObserver(ukur).observe(track);

  // kartu yang terpotong di tepi dibuat pudar
  const pudar = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('di-tepi', e.intersectionRatio < 0.95)),
    { root: track, threshold: [0, 0.95] },
  );
  items.forEach((el) => pudar.observe(el));
});

/* ---------- Bilah mengambang menyingkir saat menggulir ke bawah ---------- */
const bilah = document.querySelector<HTMLElement>('.bilah');
if (bilah) {
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    const turun = y > lastY && y > 400 && !bilah.contains(document.activeElement);
    bilah.classList.toggle('bilah-turun', turun);
    lastY = y;
  }, { passive: true });
  bilah.addEventListener('focusin', () => bilah.classList.remove('bilah-turun'));
}
