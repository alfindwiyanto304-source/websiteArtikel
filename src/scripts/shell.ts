/* Garis bawah header saat di-scroll, serta buka/tutup menu dan pencarian. */
export {};
const header = document.getElementById('header')!;
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

let lastFocus: HTMLElement | null = null;

const open = (id: string) => {
  lastFocus = document.activeElement as HTMLElement | null;
  const el = document.getElementById(id)!;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
  (el.querySelector<HTMLElement>('input') ?? el.querySelector<HTMLElement>('[data-close]'))?.focus();
};

const closeAll = () => {
  document.querySelectorAll('.overlay.open').forEach((o) => o.classList.remove('open'));
  document.body.style.overflow = '';
  lastFocus?.focus();
};

document.querySelectorAll<HTMLElement>('[data-open]').forEach((b) => b.addEventListener('click', () => open(b.dataset.open!)));
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeAll));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAll();
});
