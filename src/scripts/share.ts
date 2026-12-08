/* Salin tautan + pakai alamat halaman yang sedang dibuka pada tombol bagikan. */
export {};
const u = encodeURIComponent(location.href);

document.querySelectorAll<HTMLElement>('.share').forEach((box) => {
  const t = encodeURIComponent(box.dataset.judul ?? '');
  const href: Record<string, string> = {
    wa: `https://wa.me/?text=${t}%20${u}`,
    x: `https://x.com/intent/post?text=${t}&url=${u}`,
    email: `mailto:?subject=${t}&body=${u}`,
  };
  box.querySelectorAll<HTMLAnchorElement>('[data-bagi]').forEach((a) => (a.href = href[a.dataset.bagi!]!));
});

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-salin]');
  if (!el) return;
  e.preventDefault();
  const done = () => {
    const old = el.textContent;
    el.textContent = 'Tautan disalin';
    setTimeout(() => (el.textContent = old), 1600);
  };
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done);
  else done();
});
