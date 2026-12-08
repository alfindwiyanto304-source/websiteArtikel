// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // URL situs hanya disimpan di sini. Ganti saat domain sudah ada.
  site: 'https://nama-media.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  // true = rapatkan spasi tanpa menghapusnya, supaya jarak antar elemen inline sama.
  compressHTML: true,
});
