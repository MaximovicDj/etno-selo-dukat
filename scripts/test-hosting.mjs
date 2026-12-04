import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { gunzipSync, brotliDecompressSync } from 'node:zlib';
import { test } from 'node:test';
import { hostingHeaders } from './hosting-headers.mjs';

const policy = await readFile('dist/_headers', 'utf8');
const manifest = JSON.parse(await readFile('src/image-manifest.json', 'utf8'));
const assets = (await readdir('dist/assets')).filter(file => /\.(?:js|css)$/.test(file)).map(file => `assets/${file}`);
const rules = [];
for (const line of policy.split(/\r?\n/)) {
  if (!line || line.startsWith('#')) continue;
  if (!/^\s/.test(line)) rules.push({ pattern: line, actions: [] });
  else rules.at(-1).actions.push(line.trim());
}
// Model Pages' documented ordered detach/attach semantics. This is not an edge
// emulator; the dashboard and actual deployed headers still need verification.
function cacheFor(urlPath, sourceRules = rules) {
  let cache = [];
  for (const rule of sourceRules) {
    const regex = new RegExp('^' + rule.pattern.split('*').map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
    if (!regex.test(urlPath)) continue;
    for (const action of rule.actions) {
      if (action === '! Cache-Control') cache = [];
      else if (action.startsWith('Cache-Control: ')) cache.push(action.slice('Cache-Control: '.length));
    }
  }
  return cache.join(', ');
}

test('the built Pages policy is generated from the actual assets and respects platform limits', () => {
  assert.equal(policy, hostingHeaders(assets, manifest));
  assert(policy.includes('  X-Content-Type-Options: nosniff'));
  assert(policy.includes('  Referrer-Policy: strict-origin-when-cross-origin'));
  assert(rules.length <= 100);
  for (const line of policy.split('\n')) assert(line.length <= 2000);
});

test('only versioned JS, CSS and optimized image variants receive immutable caching', () => {
  for (const file of assets) assert.equal(cacheFor('/' + file), 'public, max-age=31536000, immutable', file);
  for (const variants of Object.values(manifest)) for (const image of variants) {
    assert.equal(cacheFor('/' + image.src), 'public, max-age=31536000, immutable', image.src);
  }
  for (const file of ['/', '/restoran/', '/smestaj/', '/proslave/', '/kontakt/', '/index.html', '/404.html', '/magaze.html', '/robots.txt', '/sitemap.xml', '/favicon.svg', '/assets/unversioned.js', '/assets/unversioned.css', '/assets/missing.html', '/images/optimized/unversioned.webp', ...Object.keys(manifest).map(source => '/' + source)]) {
    assert.equal(cacheFor(file), 'public, max-age=0, must-revalidate', file);
  }
});

test('header generation fails instead of silently exceeding Pages limits', () => {
  const tooMany = Array.from({ length: 100 }, (_, index) => `assets/test-${index}-aBcDe123.js`);
  assert.throws(() => hostingHeaders(tooMany, {}), /100 rules/);
});

test('every gzip and Brotli sidecar decompresses to the exact original file', async () => {
  let count = 0;
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = `${directory}/${entry.name}`;
      if (entry.isDirectory()) { await walk(file); continue; }
      if (!/\.(html|css|js|svg|json|txt|xml)$/.test(file)) continue;
      const original = await readFile(file);
      assert(gunzipSync(await readFile(file + '.gz')).equals(original), file);
      assert(brotliDecompressSync(await readFile(file + '.br')).equals(original), file);
      count++;
    }
  }
  await walk('dist');
  assert(count > 0);
});

test('legacy accommodation redirects remain permanent and unchanged', async () => {
  assert.equal(await readFile('dist/_redirects', 'utf8'), await readFile('public/_redirects', 'utf8'));
  const redirects = await readFile('dist/_redirects', 'utf8');
  assert(redirects.includes('/magaze /smestaj/ 301'));
  assert(redirects.includes('/magaze.html /smestaj/ 301'));
});
