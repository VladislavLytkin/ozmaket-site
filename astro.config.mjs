import { defineConfig } from 'astro/config';

// Сборка не привязана к хостингу. Оба значения задаются при сборке:
//   SITE_URL  — адрес сайта, например https://ozmaket.ru (нужен для превью ссылок в мессенджерах)
//   BASE_PATH — папка, если сайт лежит не в корне домена, например /ozmaket-site
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
