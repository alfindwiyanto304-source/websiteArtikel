/* Validasi formulir kirim karya (demo, belum tersambung ke server). */
export {};
const form = document.getElementById('form-karya') as HTMLFormElement;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = form.querySelector('.form-msg')!;
  const fields = [...form.elements] as HTMLInputElement[];
  const kosong = fields.find((el) => el.required && (el.type === 'checkbox' ? !el.checked : !el.value.trim()));
  if (kosong) {
    msg.textContent = 'Masih ada kolom yang belum diisi.';
    kosong.focus();
    return;
  }
  const email = form.elements.namedItem('email') as HTMLInputElement;
  if (!email.checkValidity()) {
    msg.textContent = 'Alamat email belum valid.';
    email.focus();
    return;
  }
  msg.textContent = 'Terima kasih, kiriman diterima. (Demo: belum tersambung ke server.)';
  form.reset();
});
