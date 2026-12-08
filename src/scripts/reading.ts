/* Header artikel: judul yang sedang dibaca + garis progres. */
export {};
const header = document.getElementById('header')!;
const judul = document.getElementById('judul-artikel')!;
const art = document.getElementById('artikel')!;
const bar = document.getElementById('progress')!;

document.getElementById('reading-title')!.textContent = judul.textContent;

const update = () => {
  header.classList.toggle('is-reading', judul.getBoundingClientRect().bottom < 0);
  const total = art.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, (scrollY - art.offsetTop) / (total || 1)));
  bar.style.width = `${p * 100}%`;
};

addEventListener('scroll', update, { passive: true });
update();
