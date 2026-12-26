import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canlı adres yayında ortam değişkeninden gelir; bilgisayarda localhost kullanılır.
const alan = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (alan ? `https://${alan}` : 'http://localhost:4321');

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  i18n: { defaultLocale: 'tr', locales: ['tr', 'en'] },
  integrations: [sitemap({ filter: (adres) => !adres.includes('/404'), i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } } })],
});
