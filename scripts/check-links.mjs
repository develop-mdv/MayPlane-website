import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import config from '../astro.config.mjs';

const root = resolve('dist');
const origin = new URL(config.site).origin;
const base = (config.base || '/').replace(/\/$/, '');
const mount = base + '/';

const tags = /<(?:a|link|script|img|source|video|track|iframe)\b([^>]*)>/gi;
const attrs = /\b(href|src|srcset|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const ids = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const pages = new Map();
const failures = new Set();
const external = new Set();

async function visit(dir) {
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) await visit(file);
    else if (file.endsWith('.html')) {
      const markup = await readFile(file, 'utf8');
      const path = mount + relative(root, file).replace(/(^|\/)index\.html$/, '$1');
      pages.set(path, {markup, ids: new Set([...markup.matchAll(ids)].map(m => decode(m[1] ?? m[2])))});
    }
  }
}

await visit(root);
if (!pages.has(mount)) throw new Error('Production home page not found. Run npm run build first.');
let checked = 0;
for (const [page, {markup}] of pages) {
  for (const tag of markup.matchAll(tags)) {
    for (const attr of tag[1].matchAll(attrs)) {
      const value = decode(attr[2] ?? attr[3]);
      const links = attr[1] === 'srcset' && !value.startsWith('data:')
        ? value.split(',').map(part => part.trim().split(/\s+/)[0])
        : [value];
      for (const link of links) {
        if (!link || link.startsWith('#:~:text=')) continue;
        const url = new URL(link, origin + page);
        if (!['https:', 'http:'].includes(url.protocol)) continue;
        if (url.origin !== origin) {
          if (attr[1] === 'href' && tag[0].startsWith('<a ')) {
            url.hash = '';
            external.add(url.href);
          }
          continue;
        }
        checked++;
        if (!url.pathname.startsWith(mount)) {
          failures.add(page + ' → ' + link + ' (outside base ' + mount + ')');
          continue;
        }
        let path, hash;
        try {
          path = decodeURIComponent(url.pathname);
          hash = decodeURIComponent(url.hash.slice(1));
        } catch {
          failures.add(page + ' → ' + link + ' (invalid percent escape)');
          continue;
        }
        const target = pages.get(path) ?? pages.get(path + '/');
        if (target) {
          if (hash && !target.ids.has(hash)) failures.add(page + ' → ' + link + ' (missing fragment)');
          continue;
        }
        const file = resolve(root, '.' + '/' + path.slice(mount.length));
        if (!file.startsWith(root + '/') || !await stat(file).then(s => s.isFile()).catch(() => false))
          failures.add(page + ' → ' + link + ' (missing page or asset)');
      }
    }
  }
}
if (process.env.CHECK_EXTERNAL === '1') {
  const links = [...external];
  let next = 0;
  let inconclusive = 0;
  await Promise.all(Array.from({length: Math.min(5, links.length)}, async () => {
    while (next < links.length) {
      const url = links[next++];
      try {
        const response = await fetch(url, {method: 'HEAD', signal: AbortSignal.timeout(6000)});
        if (response.status === 404 || response.status === 410) {
          failures.add(url + ' (HTTP ' + response.status + ')');
        } else if (!response.ok) {
          inconclusive++;
          console.warn('Check manually: ', url, ' HTTP ', response.status);
        }
      } catch {
        inconclusive++;
        console.warn('Check manually: ', url, ' (unreachable for this process)');
      }
    }
  }));
  console.log(`Probed ${links.length} external destinations; ${inconclusive} need manual confirmation.`);
}
if (failures.size) {
  console.error([...failures].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${checked} local links and assets across ${pages.size} HTML pages (base ${mount}).`);
}
