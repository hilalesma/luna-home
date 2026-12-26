import { defineConfig } from 'astro/config';

// Canlı adres yayında ortam değişkeninden gelir; bilgisayarda localhost kullanılır.
const alan = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (alan ? `https://${alan}` : 'http://localhost:4321');

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  i18n: { defaultLocale: 'tr', locales: ['tr', 'en'] },
});
