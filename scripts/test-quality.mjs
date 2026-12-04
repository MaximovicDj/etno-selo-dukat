import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { navigation, venue, copy, celebration, accommodationPage, images } from '../src/content.js';
import { pages } from '../site.config.js';
import { runtimeImageManifestPlugin } from './runtime-image-manifest.mjs';

test('navigation, SEO routes and prerendered header links share one canonical configuration', async () => {
  assert.equal(new Set(navigation.map(item => item.id)).size, navigation.length);
  assert.equal(new Set(navigation.map(item => item.href)).size, navigation.length);
  for (const page of pages) {
    const route = navigation.find(item => item.id === page.component);
    assert.equal(page.path, route.href);
    assert.equal(page.label, route.label);
    const html = await readFile(`dist/${page.file}`, 'utf8');
    const nav = html.match(/<nav id="main-navigation"[\s\S]*?<\/nav>/)[0];
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]), navigation.map(item => item.href));
  }
});

test('all pages retain a focusable skip target and mobile no-JavaScript navigation fallback', async () => {
  for (const page of pages) {
    const html = await readFile(`dist/${page.file}`, 'utf8');
    assert(/<main\b[^>]*id="main"[^>]*tabindex="-1"/.test(html));
    assert(html.includes('href="#main"'));
    const noScript = html.match(/<noscript><style>([\s\S]*?)<\/style><\/noscript>/)[1];
    assert(noScript.includes('.site-header .menu-toggle{display:none!important}'));
    assert(noScript.includes('.site-header nav{display:flex!important;position:static!important;'));
    assert(/<button\b[^>]*type="button"[^>]*class="menu-toggle"/.test(html));
    assert(html.includes('aria-expanded="false"') && html.includes('aria-controls="main-navigation"'));
  }
  const missing = await readFile('dist/404.html', 'utf8');
  assert(/<main\b[^>]*id="main"[^>]*tabindex="-1"/.test(missing));
});

test('shared price and capacity getters retain the displayed values and propagate owner edits', () => {
  const original = { price: copy.offer.price, capacity: celebration.capacity, night: accommodationPage.pricing.amountEUR };
  assert.equal(accommodationPage.pricing.amountEUR, 40);
  assert.equal(celebration.packages.length, 3);
  assert(!celebration.packages.some(pack => 'price' in pack));
  try {
    copy.offer.price = 'TEST_PRICE';
    celebration.capacity = 99;
    accommodationPage.pricing.amountEUR = 42;
    assert(copy.offer.short.includes('TEST_PRICE'));
    assert(images.poster.alt.includes('TEST_PRICE') && images.poster.alt.includes(venue.phone));
    assert(celebration.title.includes('99') && celebration.description.includes('99') && celebration.organization.includes('99'));
    assert(accommodationPage.pricing.label.includes('42'));
  } finally {
    copy.offer.price = original.price;
    celebration.capacity = original.capacity;
    accommodationPage.pricing.amountEUR = original.night;
  }
});

test('removed legacy components have no remaining source references', async () => {
  async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = `${directory}/${entry.name}`;
      if (entry.isDirectory()) { await scan(file); continue; }
      if (/\.(vue|js)$/.test(file)) assert(!/StorySection|ImageCarousel/.test(await readFile(file, 'utf8')), file);
    }
  }
  await scan('src');
});

test('navigation keyboard handlers restore focus on Escape and close on focus exit', async () => {
  const server = await createServer({ configFile: false, plugins: [vue(), runtimeImageManifestPlugin()],
    appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null, hmr: false } });
  try {
    const { default: Header } = await server.ssrLoadModule('/src/components/SiteHeader.vue');
    let state;
    await renderToString(createSSRApp({ setup() {
      state = Header.setup({ current: 'home', depth: 0 }, { expose() {} });
      return () => null;
    } }));
    let focused = 0;
    state.toggle.value = { focus: () => focused++ };
    state.open.value = true;
    state.close({ key: 'Tab' });
    assert.equal(state.open.value, true);
    state.close({ key: 'Escape' });
    assert.equal(state.open.value, false);
    assert.equal(focused, 1);
    state.open.value = true;
    state.leaveHeader({ currentTarget: { contains: () => true }, relatedTarget: {} });
    assert.equal(state.open.value, true);
    state.leaveHeader({ currentTarget: { contains: () => false }, relatedTarget: null });
    assert.equal(state.open.value, false);
    state.open.value = true;
    state.desktop({ matches: true });
    assert.equal(state.open.value, false);
  } finally { await server.close(); }
});

test('footer retains the prerendered year when the client clock has moved to another year', async () => {
  const server = await createServer({ configFile: false, plugins: [vue(), runtimeImageManifestPlugin()],
    appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null, hmr: false } });
  const oldDocument = globalThis.document;
  const originalYear = Date.prototype.getUTCFullYear;
  try {
    const { default: Footer } = await server.ssrLoadModule('/src/components/SiteFooter.vue');
    const html = await readFile('dist/index.html', 'utf8');
    const year = html.match(/data-copyright-year="(\d{4})"/)[1];
    Date.prototype.getUTCFullYear = () => 2099;
    globalThis.document = { querySelector: selector => selector === '[data-copyright-year]' ? { getAttribute: () => year } : null };
    const rendered = await renderToString(createSSRApp(Footer));
    assert(rendered.includes(`data-copyright-year="${year}"`));
    assert(!rendered.includes('2099'));
  } finally {
    Date.prototype.getUTCFullYear = originalYear;
    if (oldDocument === undefined) delete globalThis.document; else globalThis.document = oldDocument;
    await server.close();
  }
});

test('corrected solid footer and navigation colors meet their contrast thresholds', async () => {
  function luminance(hex) {
    const [r, g, b] = hex.match(/../g).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return r * .2126 + g * .7152 + b * .0722;
  }
  const contrast = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
  const css = await readFile('src/style.css', 'utf8');
  const footer = await readFile('src/components/SiteFooter.vue', 'utf8');
  assert(css.includes('color: #8b652f;') && footer.includes('color: #fff;') && footer.includes('outline-color: #e5bd78;'));
  assert(contrast('8b652f', 'f8f5ed') >= 4.5);
  assert(contrast('ffffff', '203d2b') >= 4.5);
  assert(contrast('e5bd78', '203d2b') >= 3);
});
