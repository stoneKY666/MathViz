import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('site/dist');
const read = (path) => readFileSync(path, 'utf8');
for (const doc of ['README.md', 'README_EN.md', 'docs/deployment.md', 'docs/teaching-guide.md']) {
  for (const [, href] of read(doc).matchAll(/\]\(([^)]+)\)/g)) {
    if (!href.startsWith('https:') && !href.startsWith('http:')) {
      assert(existsSync(resolve(dirname(doc), href)), doc + ' missing ' + href);
    }
  }
}
for (const slug of ['', 'quadratic', 'lens', 'projectile']) {
  const folder = resolve(root, slug);
  const html = read(resolve(folder, 'index.html'));
  assert(html.includes('data-lesson='));
  assert(existsSync(resolve(root, (slug || 'cover') + '.png')));
  for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https:|data:)/.test(path)) continue;
    assert(!path.startsWith('/'), 'Use project-relative links: ' + path);
    assert(existsSync(resolve(folder, path.split('#')[0])), 'Missing site resource: ' + path);
  }
  if (!slug) continue;
  const offline = read(resolve(root, 'downloads', slug + '.html'));
  assert(offline.includes('<script>') && offline.includes('<style>'));
  assert(
    !/(?:src=|@import|<link rel="stylesheet"|url\(https?:)/i.test(offline),
    'External dependency in ' + slug,
  );
}
console.log('Checked documentation links, classroom assets and offline files.');
