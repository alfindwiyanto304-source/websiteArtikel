// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

/*
 * Admin Keystatic (/keystatic):
 * - selalu ada saat `npm run dev`;
 * - ikut di-build hanya bila mode "github" lengkap diatur, supaya tidak pernah ada admin tanpa login.
 * Tanpa admin, hasil build murni statis tanpa adapter.
 */
const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const isDev = process.argv.includes('dev');
const github = env.PUBLIC_KEYSTATIC_STORAGE === 'github';
const kurang = [
  'PUBLIC_KEYSTATIC_GITHUB_REPO',
  'KEYSTATIC_GITHUB_CLIENT_ID',
  'KEYSTATIC_GITHUB_CLIENT_SECRET',
  'KEYSTATIC_SECRET',
].filter((k) => !env[k]);
const admin = isDev || (github && kurang.length === 0);

if (!isDev && github && kurang.length) {
  console.warn(`[keystatic] Admin tidak di-build. Environment variable belum diisi: ${kurang.join(', ')}`);
}

export default defineConfig({
  // URL situs hanya disimpan di sini. Ganti saat domain sudah ada.
  site: 'https://website-artikel-alpha.vercel.app',
  // halaman pembaca selalu statis; hanya rute admin yang berjalan di server
  output: 'static',
  trailingSlash: 'never',
  // true = rapatkan spasi tanpa menghapusnya, supaya jarak antar elemen inline sama.
  compressHTML: true,
  integrations: admin ? [react(), keystatic()] : [],
  adapter: admin && !isDev ? vercel() : undefined,
});
