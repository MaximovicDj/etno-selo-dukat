import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { pages, defaultSiteUrl } from '../site.config.js';
import { venue, accommodationPage, celebration } from '../src/content.js';
import { restaurantMenu } from '../src/restaurantMenu.js';
import { structuredData } from './seo.mjs';

const origin = defaultSiteUrl;
const pageFor = component => pages.find(page => page.component === component);
const graphFor = component => structuredData(pageFor(component), origin)['@graph'];
function objects(value) {
  if (!value || typeof value !== 'object') return [];
  return [value, ...Object.values(value).flatMap(objects)];
}

test('prerendered graphs match the generator and preserve linked entity identifiers', async () => {
  for (const page of pages) {
    const html = await readFile(`dist/${page.file}`, 'utf8');
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
    assert.equal(scripts.length, 1, page.file);
    const data = JSON.parse(scripts[0][1]);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
    const builtOrigin = new URL(canonical).origin;
    assert.deepEqual(data, structuredData(page, builtOrigin));
    assert.equal(data['@context'], 'https://schema.org');
    const nodes = objects(data);
    const definitions = nodes.filter(node => node['@id'] && Object.keys(node).length > 1);
    const ids = new Set(definitions.map(node => node['@id']));
    assert.equal(ids.size, definitions.length, `${page.file}: duplicate entity definitions`);
    for (const node of nodes) {
      if (node['@id']) {
        assert.equal(new URL(node['@id']).origin, builtOrigin);
        assert(ids.has(node['@id']) || node['@id'] === `${builtOrigin}/restoran/#menu-prikaz`, 'unresolved entity reference');
      }
      for (const key of ['url', 'image', 'hasMap']) if (typeof node[key] === 'string') assert.match(node[key], /^https?:\/\//);
      assert(!node.aggregateRating && !node.review && !node.geo);
      assert(!['Event', 'FAQPage', 'Review', 'GeoCoordinates'].includes(node['@type']));
    }
    const business = data['@graph'].find(node => node['@id'] === `${builtOrigin}/#business`);
    assert.deepEqual(business['@type'], ['Restaurant', 'LodgingBusiness']);
    const website = data['@graph'].find(node => node['@id'] === `${builtOrigin}/#website`);
    assert.equal(website.publisher['@id'], business['@id']);
    const webpage = data['@graph'].find(node => node['@id'] === `${canonical}#webpage`);
    assert.equal(webpage['@type'], page.component === 'contact' ? 'ContactPage' : 'WebPage');
    assert.equal(webpage.isPartOf['@id'], website['@id']);
    assert(ids.has(webpage.mainEntity['@id']));
    if (page.path !== '/') {
      assert.equal(webpage.breadcrumb['@id'], `${canonical}#breadcrumb`);
      const breadcrumb = definitions.find(node => node['@id'] === webpage.breadcrumb['@id']);
      assert.deepEqual(breadcrumb.itemListElement.map(item => item.item), [builtOrigin + '/', canonical]);
    } else assert(!webpage.breadcrumb);
  }
});

test('menu sections, all dishes and offers match the visible restaurant menu', async () => {
  const graph = graphFor('restaurant');
  const menu = graph.find(node => node['@type'] === 'Menu');
  assert.equal(graph[0].hasMenu['@id'], menu['@id']);
  assert.equal(menu.hasMenuSection.length, restaurantMenu.length);
  const html = await readFile('dist/restoran/index.html', 'utf8');
  const body = html.match(/<main\b[\s\S]*?<\/main>/)[0];
  const format = value => new Intl.NumberFormat('sr-RS', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  let count = 0;
  restaurantMenu.forEach((source, index) => {
    const section = menu.hasMenuSection[index];
    assert.equal(section.name, source.title);
    assert.equal(section.hasMenuSection.length, source.groups.length);
    source.groups.forEach((group, groupIndex) => {
      const target = section.hasMenuSection[groupIndex];
      assert.equal(target.name, group.title);
      assert.equal(target.hasMenuItem.length, group.items.length);
      group.items.forEach((item, itemIndex) => {
        const node = target.hasMenuItem[itemIndex];
        assert.equal(node.name, item.name);
        assert(body.includes(item.name), `missing visible dish: ${item.name}`);
        if (item.portion) assert(node.description.includes(item.portion) && body.includes(item.portion));
        if (item.description) assert(node.description.includes(item.description) && body.includes(item.description));
        assert.equal(node.offers.price, item.price);
        assert.equal(node.offers.priceCurrency, 'RSD');
        assert.equal(node.offers.seller['@id'], graph[0]['@id']);
        assert(body.includes(format(item.price)), `missing visible price: ${item.name}`);
        assert(!node.offers.availability && !node.offers.priceValidUntil);
        count++;
      });
    });
  });
  assert.equal((body.match(/class="readable-menu__dish"/g) || []).length, count);
  for (const page of pages.filter(page => page.component !== 'restaurant')) {
    assert(!structuredData(page, origin)['@graph'].some(node => node['@type'] === 'Menu'));
  }
});

test('menu identifiers survive reordering, and invalid prices do not create offers', () => {
  const items = restaurantMenu[0].groups[0].items;
  const original = [...items];
  const ids = () => objects(graphFor('restaurant')).filter(node => node['@type'] === 'MenuItem').map(node => node['@id']).sort();
  const before = ids();
  const price = items[0].price;
  try {
    items.reverse();
    assert.deepEqual(ids(), before);
    original[0].price = NaN;
    const node = objects(graphFor('restaurant')).find(node => node['@type'] === 'MenuItem' && node.name === original[0].name);
    assert(!node.offers);
  } finally {
    original[0].price = price;
    items.splice(0, items.length, ...original);
  }
});

test('accommodation describes existing units without selling unconfirmed availability', () => {
  const graph = graphFor('stay');
  const units = graph.filter(node => node['@type'] === 'Accommodation');
  assert.deepEqual(units.map(unit => unit.name), accommodationPage.units.filter(unit => !unit.inPreparation).map(unit => unit.name));
  assert.deepEqual(graph[0].containsPlace, units.map(unit => ({ '@id': unit['@id'] })));
  for (const unit of units) assert.equal(unit.containedInPlace['@id'], graph[0]['@id']);
  for (const unit of accommodationPage.units.filter(unit => unit.inPreparation)) assert(!JSON.stringify(graph).includes(unit.name));
  assert(!objects(graph).some(node => node['@type'] === 'Offer' || node.availability));
});

test('celebrations are a linked service without events or unpublished package prices', () => {
  const graph = graphFor('celebrations');
  const service = graph.find(node => node['@type'] === 'Service');
  assert.equal(service.name, celebration.pageTitle);
  assert.equal(service.description, celebration.pageDescription);
  assert.equal(service.provider['@id'], graph[0]['@id']);
  assert.equal(graph.find(node => node['@type'] === 'WebPage').mainEntity['@id'], service['@id']);
  assert(!objects(graph).some(node => ['Offer', 'Event'].includes(node['@type']) || node.price));
});

test('opening hours use the owner-confirmed schedule and remain absent otherwise', () => {
  const original = structuredClone(venue.hours);
  try {
    venue.hours.schedule = [{ label: 'TEST ONLY', dayOfWeek: ['https://schema.org/Monday'], opens: '11:15', closes: '17:45' }];
    venue.hours.verified = false;
    assert(!graphFor('contact')[0].openingHoursSpecification);
    venue.hours.verified = true;
    assert.deepEqual(graphFor('contact')[0].openingHoursSpecification, [{
      '@type': 'OpeningHoursSpecification', dayOfWeek: ['https://schema.org/Monday'], opens: '11:15', closes: '17:45',
    }]);
    venue.hours.schedule = [];
    assert(!graphFor('contact')[0].openingHoursSpecification);
  } finally { Object.assign(venue.hours, original); }
});
