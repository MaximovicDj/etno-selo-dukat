import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';
import sharp from 'sharp';
import { createServer } from 'vite';
import { posterSizes } from '../src/imageLayouts.js';
import { runtimeImageManifestPlugin } from './runtime-image-manifest.mjs';

const manifest = JSON.parse(await readFile('src/image-manifest.json', 'utf8'));
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));

test('all manifest candidates exist and have matching intrinsic dimensions within resize rounding', async () => {
  for (const [source, variants] of Object.entries(manifest)) {
    await stat(`public/${source}`);
    let previous = 0;
    for (const image of variants) {
      assert(image.width > previous, `${source}: unordered or duplicate width`);
      previous = image.width;
      assert.match(image.src, /-[a-f0-9]{10}-\d+\.webp$/);
      const metadata = await sharp(`public/${image.src}`).metadata();
      assert.equal(metadata.width, image.width, image.src);
      // Existing manifest heights use Math.round; libvips can round a half pixel down.
      assert(Math.abs(metadata.height - image.height) <= 1, `${image.src}: incorrect height`);
    }
  }
});

test('reviewed large variants stay within their selective transfer budgets', async () => {
  for (const [source, width, encoding, budget] of [
    ['dukat-banner-optimized.webp', 1186, 'q76', 550000],
    ['stay-hero-blue-cottage.png', 1024, 'q76', 450000],
    ['wednesday-poster-sharp-v2.webp', 640, 'q90', 230000],
    ['wednesday-poster-sharp-v2.webp', 1052, 'q90', 450000],
    ['celebration-offer.jpg', 1024, 'q88', 550000],
    ['restaurant-homestead-watermark.png', 1440, 'q80', 600000],
  ]) {
    const image = manifest[`images/${source}`].find(image => image.width === width);
    assert.equal(image.encoding, encoding);
    assert((await stat(`public/${image.src}`)).size <= budget, `${source} ${width}px exceeds budget`);
  }
});

test('the transparent decoration preserves its alpha channel and provides mobile candidates', async () => {
  const source = 'images/restaurant-homestead-watermark.png';
  const variants = manifest[source];
  assert.deepEqual(variants.map(image => image.width), [640, 960, 1440]);
  for (const image of variants) {
    const actual = await sharp(`public/${image.src}`).extractChannel('alpha').raw().toBuffer();
    const expected = await sharp(`public/${source}`).rotate().resize({ width: image.width, withoutEnlargement: true }).extractChannel('alpha').raw().toBuffer();
    assert(actual.equals(expected), `${source} ${image.width}px: altered transparency`);
  }
  assert.deepEqual(manifest['images/celebration-offer.jpg'].map(image => image.width), [640, 960, 1024]);
});

test('hero preloads and initial HTML images share the exact responsive request hints', async () => {
  for (const file of ['index.html', 'smestaj/index.html', 'magaze.html', 'proslave/index.html']) {
    const html = await readFile(`dist/${file}`, 'utf8');
    const preload = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]))
      .find(attrs => attrs.rel === 'preload' && attrs.as === 'image');
    assert(preload, `${file}: missing hero preload`);
    const image = [...html.matchAll(/<img\b[^>]*>/g)].map(match => attributes(match[0]))
      .find(attrs => attrs.src === preload.href);
    assert(image, `${file}: preload does not match a rendered image`);
    assert.equal(image.srcset, preload.imagesrcset);
    assert.equal(image.sizes, preload.imagesizes);
    assert.equal(image.loading, 'eager');
    assert.equal(image.fetchpriority, 'high');
  }
});

test('Wednesday posters stay lazy and retain the original full-size link', async () => {
  for (const file of ['index.html', 'restoran/index.html']) {
    const html = await readFile(`dist/${file}`, 'utf8');
    const image = [...html.matchAll(/<img\b[^>]*>/g)].map(match => attributes(match[0]))
      .find(attrs => attrs['data-source'] === 'images/wednesday-poster-sharp-v2.webp');
    assert.equal(image.loading, 'lazy');
    assert.equal(image.fetchpriority, 'auto');
    assert.equal(image.sizes, posterSizes);
    assert(html.includes('href="/images/wednesday-poster-sharp-v2.webp"'));
  }
});

test('the runtime manifest preserves every responsive URL and dimension without build metadata', async () => {
  const server = await createServer({
    configFile: false, appType: 'custom', plugins: [runtimeImageManifestPlugin()],
    optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null, hmr: false },
  });
  try {
    const { default: runtime } = await server.ssrLoadModule('/src/image-manifest.json?runtime');
    const { default: full } = await server.ssrLoadModule('/src/image-manifest.json');
    const { imageSource, imageDimensions, imageSrcset } = await server.ssrLoadModule('/src/imageSources.js');
    assert.deepEqual(full, manifest, 'the authoritative manifest must not be transformed');
    assert.deepEqual(Object.keys(runtime), Object.keys(manifest));
    for (const [source, variants] of Object.entries(manifest)) {
      assert.deepEqual(runtime[source], variants.map(({ width, height, src }) => ({ width, height, src })));
      assert.equal(imageSrcset(source), variants.map(image => `/${image.src} ${image.width}w`).join(', '));
      const largest = variants.at(-1);
      assert.deepEqual(imageDimensions(source), { width: largest.width, height: largest.height });
      for (const image of variants) assert.equal(imageSource(source, image.width), '/' + image.src);
    }
  } finally { await server.close(); }
});

test('font requests retain all active families and weights without unused Noto Sans italics', async () => {
  for (const file of ['index.html', 'restoran/index.html', 'smestaj/index.html', 'proslave/index.html', 'kontakt/index.html', '404.html']) {
    const html = await readFile(`dist/${file}`, 'utf8');
    const links = [...html.matchAll(/href="(https:\/\/fonts.googleapis.com\/css2[^"]+)"/g)];
    assert.equal(links.length, 1, file);
    const url = new URL(links[0][1].replaceAll('&amp;', '&'));
    assert.deepEqual(url.searchParams.getAll('family'), [
      'Cormorant Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600',
      'Noto Sans:wght@400;500;600;700',
    ]);
    assert.equal(url.searchParams.get('display'), 'swap');
  }
});
