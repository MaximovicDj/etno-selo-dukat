import { readFileSync } from 'node:fs';
import { pages, normalizeSiteUrl, defaultSiteUrl } from '../site.config.js';
import { venue, restaurantPage, accommodationPage, celebration } from '../src/content.js';
import { restaurantMenu } from '../src/restaurantMenu.js';

const manifest = JSON.parse(readFileSync(new URL('../src/image-manifest.json', import.meta.url), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');

function menuData(url, businessId) {
  return {
    '@type': 'Menu', '@id': url('/restoran/#menu-prikaz'),
    name: restaurantPage.menuTitle, url: url('/restoran/#menu-prikaz'),
    inLanguage: 'sr-Cyrl', about: { '@id': businessId },
    hasMenuSection: restaurantMenu.map(menu => ({
      '@type': 'MenuSection', '@id': url(`/restoran/#menu-section-${menu.id}`),
      name: menu.title, description: menu.subtitle,
      hasMenuSection: menu.groups.map(group => ({
        '@type': 'MenuSection',
        '@id': url(`/restoran/#menu-section-${menu.id}-${encodeURIComponent(group.title)}`),
        name: group.title,
        hasMenuItem: group.items.map(item => ({
          '@type': 'MenuItem',
          // Names and portions distinguish variants without depending on array order.
          '@id': url(`/restoran/#menu-item-${menu.id}-${encodeURIComponent([group.title, item.name, item.portion].filter(Boolean).join('-'))}`),
          name: item.name,
          ...((item.description || item.portion) ? { description: [item.description, item.portion].filter(Boolean).join(' · ') } : {}),
          ...(Number.isFinite(item.price) && item.price > 0 ? {
            offers: { '@type': 'Offer', price: item.price, priceCurrency: 'RSD', seller: { '@id': businessId } },
          } : {}),
        })),
      })),
    })),
  };
}

export function structuredData(page, origin) {
  const url = route => `${origin}${route}`;
  const image = url(`/${manifest[page.image]?.at(-1)?.src || page.image}`);
  const businessId = url('/#business');
  const business = {
    '@type': ['Restaurant', 'LodgingBusiness'], '@id': businessId,
    name: venue.name, alternateName: venue.nameLatin,
    description: 'Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.',
    telephone: venue.tel.replace('tel:', ''), email: venue.email,
    address: { '@type': 'PostalAddress', streetAddress: venue.address, addressLocality: venue.localityName, addressRegion: venue.region, postalCode: venue.postalCode, addressCountry: venue.countryCode },
    servesCuisine: 'Српска домаћа кухиња', hasMap: venue.directions,
    sameAs: venue.socialProfiles, image,
    ...(origin ? { url: url('/'), hasMenu: { '@id': url('/restoran/#menu-prikaz') } } : {}),
  };
  if (venue.hours.verified && venue.hours.schedule.length) business.openingHoursSpecification = venue.hours.schedule.map(entry => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: entry.dayOfWeek, opens: entry.opens, closes: entry.closes,
  }));
  // Google excludes self-serving LocalBusiness reviews from review rich results.
  // Do not copy a third-party rating into aggregateRating.
  const webpage = {
    '@type': page.component === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': url(`${page.path}#webpage`), name: page.title, description: page.description,
    inLanguage: 'sr-Cyrl', isPartOf: { '@id': url('/#website') }, about: { '@id': businessId },
    mainEntity: { '@id': businessId },
    ...(origin ? { url: url(page.path) } : {}),
  };
  const graph = [business, {
    '@type': 'WebSite', '@id': url('/#website'), name: venue.name,
    inLanguage: 'sr-Cyrl', publisher: { '@id': businessId },
    ...(origin ? { url: url('/') } : {}),
  }, webpage];
  if (origin && page.path !== '/') {
    const breadcrumbId = url(`${page.path}#breadcrumb`);
    webpage.breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Почетна', item: url('/') },
        { '@type': 'ListItem', position: 2, name: page.label, item: url(page.path) },
      ],
    });
  }
  if (page.component === 'restaurant') graph.push(menuData(url, businessId));
  if (page.component === 'stay') {
    // These are physical spaces, not offers or a claim of live availability.
    // Units still in preparation are deliberately excluded.
    const units = accommodationPage.units.filter(unit => !unit.inPreparation).map(unit => ({
      '@type': 'Accommodation', '@id': url(`/smestaj/#magaza-${unit.number}`),
      name: unit.name, description: unit.description,
      image: url(`/${manifest[unit.image.src]?.at(-1)?.src || unit.image.src}`),
      containedInPlace: { '@id': businessId },
    }));
    business.containsPlace = units.map(unit => ({ '@id': unit['@id'] }));
    graph.push(...units);
    // The visible EUR 40 price has no confirmed per-person/per-unit basis yet.
    // Do not attach it to a specific unit or invent an accommodation Offer.
  }
  if (page.component === 'celebrations') {
    const serviceId = url('/proslave/#service');
    webpage.mainEntity = { '@id': serviceId };
    graph.push({
      '@type': 'Service', '@id': serviceId,
      name: celebration.pageTitle, description: celebration.pageDescription,
      provider: { '@id': businessId }, url: url('/proslave/'),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function seoPlugin(siteUrl = '', verification = '') {
  const origin = normalizeSiteUrl(siteUrl || defaultSiteUrl);
  return {
    name: 'local-search-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const page = pages.find(page => `/${page.file}` === context.path);
        if (!page) return html;
        html = html.replace(/<html\s+lang=["'][^"']+["']/i, '<html lang="sr"')
          .replace(/<title>[\s\S]*?<\/title>/i, '')
          .replace(/<meta\s+[^>]*(?:name=["'](?:description|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>/gi, '');
        const meta = (key, value, property = false) => `<meta ${property ? 'property' : 'name'}="${key}" content="${escape(value)}">`;
        const tags = [
          `<title>${escape(page.title)}</title>`, meta('description', page.description),
          meta('robots', 'index, follow, max-image-preview:large'),
          meta('og:title', page.title, true), meta('og:description', page.description, true),
          meta('og:type', 'website', true), meta('og:site_name', venue.name, true), meta('og:locale', 'sr_RS', true),
          meta('twitter:card', 'summary_large_image'), meta('twitter:title', page.title), meta('twitter:description', page.description),
          '<noscript><style>.readable-menu__panel{display:block!important}.readable-menu__tabs{display:none}@media(max-width:799px){.site-header.wrap{flex-wrap:wrap}.site-header .menu-toggle{display:none!important}.site-header nav{display:flex!important;position:static!important;flex-basis:100%;flex-wrap:wrap;gap:8px;padding:12px 0!important;box-shadow:none}}</style></noscript>',
          `<script type="application/ld+json">${json(structuredData(page, origin))}</script>`,
        ];
        if (origin) {
          const image = `${origin}/${manifest[page.image]?.at(-1)?.src || page.image}`;
          tags.push(`<link rel="canonical" href="${escape(origin + page.path)}">`, meta('og:url', origin + page.path, true),
            meta('og:image', image, true), meta('og:image:alt', venue.name, true), meta('twitter:image', image));
        }
        if (verification) tags.push(meta('google-site-verification', verification));
        return html.replace('</head>', `${tags.join('\n    ')}\n  </head>`);
      },
    },
    generateBundle() {
      const sitemap = origin ? `\nSitemap: ${origin}/sitemap.xml\n` : '';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${sitemap}` });
      if (origin) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(page => !page.legacy).map(page => `  <url><loc>${escape(origin + page.path)}</loc></url>`).join('\n')}\n</urlset>\n` });
    },
  };
}
