import { build } from 'astro';
import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
await build({});

// Include the seven local project pages and keep links to the rest of
// the studio (pricing, contact and legal pages) on their original host.
const pages = (await readdir('.pages', {recursive: true})).filter(name => name.endsWith('.html'));
for (const name of pages) {
  const file = path.join('.pages', name);
  const html = await readFile(file, 'utf8');
  const fixed = html.replace(/(<a\b[^>]*?\bhref=")(\/(?!\/)[^"]*)"/gi, (all, prefix, href) => {
    const route = new URL(href, 'https://www.omnyalab.com').pathname.replace(/^\/(?:ar|it)(?=\/|$)/, '');
    if (!route || route === '/' || /^\/(work|demo)(\/|$)/.test(route)) return all;
    return prefix + 'https://www.omnyalab.com' + href + '"';
  });
  await writeFile(file, fixed);
}
await cp('.pages', 'site', {recursive: true});
console.log('Gallery and portfolio pages exported to site/.');
