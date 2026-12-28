// Проверяет, что все внутренние ссылки, картинки и якоря в dist существуют.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const pages = globSync('dist/**/*.html');
const broken = [];

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const links = [...html.matchAll(/(?:href|src|data-full)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) links.push(...m[1].split(', ').map((s) => s.split(' ')[0]));
  for (const link of new Set(links)) {
    if (/^(https?:|tel:|mailto:|data:)/.test(link)) continue;
    const [path, hash] = link.split('#');
    const local = path && path.startsWith(base + '/') ? path.slice(base.length) : path;
    const file = !path ? page : join('dist', decodeURIComponent(local), path.endsWith('/') ? 'index.html' : '');
    const ok = existsSync(file) && (!path || path.startsWith(base + '/'));
    if (!ok || (hash && !readFileSync(file, 'utf8').includes(`id="${hash}"`))) broken.push(`${page}: ${link}`);
  }
}

console.log(`Страниц: ${pages.length}, битых ссылок: ${broken.length}`);
if (broken.length) {
  console.error(broken.join('\n'));
  process.exit(1);
}
