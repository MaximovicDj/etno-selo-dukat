import { venue, navigation, celebration } from './src/content.js';

const route = id => {
  const item = navigation.find(item => item.id === id);
  if (!item) throw new Error(`Missing navigation route: ${id}`);
  return { path: item.href, component: item.id, label: item.label };
};

// The confirmed public origin is the default; hosting can override SITE_URL.
export const defaultSiteUrl = 'https://etnoselodukat.rs';
const accommodationSeo = {
  title: 'Смештај у Мислођину код Обреновца | Етно село Дукат',
  description: 'Преноћите у традиционалним магазама Етно села Дукат у Мислођину код Обреновца. Погледајте фотографије и позовите за доступност и резервацију.',
};
export const pages = [
  {
    file: 'index.html', ...route('home'),
    title: 'Етно село Дукат – ресторан и смештај код Обреновца',
    description: 'Посетите Етно село Дукат у Мислођину код Обреновца. Домаћа кухиња, смештај у традиционалним магазама и сала за прославе. Позовите за резервације.',
    image: 'images/dukat-banner-optimized.webp',
  },
  {
    file: 'restoran/index.html', ...route('restaurant'),
    title: 'Етно ресторан у Мислођину код Обреновца | Дукат',
    description: 'Домаћа кухиња у Етно селу Дукат у Мислођину код Обреновца. Погледајте јеловник са ценама и позовите за резервацију стола.',
    image: 'images/celebration-hall-wide.jpg',
  },
  {
    file: 'smestaj/index.html', ...route('stay'),
    ...accommodationSeo,
    image: 'images/stay-hero-blue-cottage.png',
  },
  {
    file: 'proslave/index.html', ...route('celebrations'),
    title: 'Прославе у Мислођину код Обреновца | Етно село Дукат',
    description: `Сала за прославе до ${celebration.capacity} гостију у Етно селу Дукат у Мислођину код Обреновца. Погледајте меније и позовите за договор о термину.`,
    image: 'images/celebration-hall-wide.jpg',
  },
  {
    file: 'kontakt/index.html', ...route('contact'),
    title: `Контакт и резервације | ${venue.name}, ${venue.localityName}`,
    description: `${venue.name}, ${venue.address}, ${venue.localityName} код Обреновца. Позовите ${venue.phone} за резервације и отворите упутства за долазак на Гугл мапама.`,
    image: 'images/dukat-banner-optimized.webp',
  },
  // Legacy address stays usable, but shares the accommodation canonical URL.
  {
    file: 'magaze.html', ...route('stay'), legacy: true,
    ...accommodationSeo,
    image: 'images/stay-hero-blue-cottage.png',
  },
];

export function normalizeSiteUrl(value = '') {
  if (!value.trim()) return '';
  const url = new URL(value.trim());
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('SITE_URL must be the public site origin, e.g. https://your-domain.rs (without a path, query or credentials).');
  }
  return url.origin;
}
