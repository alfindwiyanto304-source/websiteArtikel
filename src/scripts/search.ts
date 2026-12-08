/* Pencarian di indeks artikel yang ditanam di halaman. */
export {};
interface Item { url: string; title: string; img: string; meta: string; text: string }

const items: Item[] = JSON.parse(document.getElementById('indeks-cari')!.textContent!);
const q = document.getElementById('q') as HTMLInputElement;
const hasil = document.getElementById('hasil')!;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

q.form!.addEventListener('submit', (e) => e.preventDefault());

q.addEventListener('input', () => {
  const k = q.value.trim().toLowerCase();
  if (!k) {
    hasil.innerHTML = '';
    return;
  }
  const found = items.filter((a) => a.text.includes(k));
  hasil.innerHTML = found.length
    ? found
        .map(
          (a) => `
  <li><a href="${esc(a.url)}">
    <div class="img" style="aspect-ratio:1/1"><img src="${esc(a.img)}" alt="" loading="lazy"></div>
    <span><span class="t">${esc(a.title)}</span><span class="meta">${esc(a.meta)}</span></span>
  </a></li>`,
        )
        .join('')
    : '<li class="meta" style="padding:18px 0">Tidak ada hasil untuk kata kunci itu.</li>';
});
