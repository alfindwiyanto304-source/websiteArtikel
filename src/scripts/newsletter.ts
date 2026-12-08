/* Validasi formulir newsletter (demo, belum tersambung ke layanan email). */
export {};
document.addEventListener('submit', (e) => {
  const form = (e.target as Element).closest<HTMLFormElement>('form.nl-form');
  if (!form) return;
  e.preventDefault();
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim());
  form.querySelector('.nl-msg')!.textContent = ok
    ? 'Terima kasih. (Demo: belum tersambung ke layanan email.)'
    : 'Alamat email belum valid.';
});
