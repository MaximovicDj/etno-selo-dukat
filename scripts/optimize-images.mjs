import { readdir, readFile, writeFile, mkdir, stat, unlink } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { backgroundImages } from '../src/backgroundImages.js';
import { restaurantMenu } from '../src/restaurantMenu.js';

// Menu posters are opened through direct original links, never responsive images.
const originalOnly = new Set(restaurantMenu.map(menu => menu.source));

// Reviewed individually: do not lower the quality of the rest of the library.
// Transparent photographs/illustrations do not inherently require lossless RGB.
const overrides = {
  'images/dukat-banner-optimized.webp': { quality: 76, lossless: false },
  'images/stay-hero-blue-cottage.png': { quality: 76, lossless: false },
  'images/wednesday-poster-sharp-v2.webp': { quality: 90, lossless: false },
  'images/celebration-offer.jpg': { quality: 88, lossless: false, widths: [640, 960] },
  'images/restaurant-homestead-watermark.png': { quality: 80, lossless: false, widths: [640, 960] },
};

const root = 'public/images';
const output = `${root}/optimized`;
await mkdir(output, { recursive: true });
const manifest = {};
let before = 0;
let after = 0;
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'optimized') await walk(file);
      continue;
    }
    if (!/\.(png|jpe?g|webp)$/i.test(entry.name)) continue;
    const source = file.replaceAll('\\', '/').replace(/^public\//, '');
    if (originalOnly.has(source)) continue;
    const input = await readFile(file);
    const metadata = await sharp(input).metadata();
    const width = metadata.autoOrient?.width || metadata.width;
    const height = metadata.autoOrient?.height || metadata.height;
    const logo = entry.name.startsWith('dukat-logo');
    // Keep the established defaults, except for the explicitly reviewed sources.
    const profile = overrides[source];
    const lossless = profile?.lossless ?? (logo || metadata.hasAlpha || /^(menu-|celebration-offer|wednesday-poster)/.test(entry.name));
    const quality = profile?.quality ?? 80;
    const maxWidth = Math.min(width, 1440);
    // Decorations currently request only the native size; the logo renders at 64–74px.
    const candidates = logo ? [80, 160, 240, Math.min(240, maxWidth)]
      : backgroundImages.includes(source) ? [...(profile?.widths || []), maxWidth]
      : [160, 320, 480, 640, 768, 960, 1280, maxWidth];
    const widths = [...new Set(candidates.filter(w => w <= maxWidth))].sort((a,b) => a-b);
    const settings = { version: 3, quality, lossless, maxWidth, effort: 6, smartSubsample: true, alphaQuality: 100 };
    const hash = createHash('sha256').update(input).update(JSON.stringify(settings)).digest('hex').slice(0, 10);
    const stem = path.basename(file, path.extname(file));
    const variants = [];
    for (const size of widths) {
      const name = `${stem}-${hash}-${size}.webp`;
      const destination = path.join(output, name);
      try { await stat(destination); } catch {
        await sharp(input).rotate().resize({ width: size, withoutEnlargement: true })
          .webp({ quality, lossless, effort: 6, smartSubsample: true, alphaQuality: 100 }).toFile(destination);
      }
      variants.push({ width: size, height: Math.round(height * size / width), src: `images/optimized/${name}`, encoding: lossless ? 'lossless' : `q${quality}` });
    }
    manifest[source] = variants;
    before += input.length;
    after += (await stat(`public/${variants.at(-1).src}`)).size;
  }
}
await walk(root);
await writeFile('src/image-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
if (process.argv.includes('--prune')) {
  const absoluteOutput = path.resolve(output);
  const workspaceImages = path.resolve(root) + path.sep;
  if (!absoluteOutput.startsWith(workspaceImages)) throw new Error('Generated output is outside public/images');
  const referenced = new Set(Object.values(manifest).flat().map(image => path.resolve('public', image.src)));
  for (const entry of await readdir(absoluteOutput, { withFileTypes: true })) {
    const target = path.resolve(absoluteOutput, entry.name);
    if (entry.isFile() && /^[a-z0-9-]+-[a-f0-9]{10}-\d+\.(webp|jpe?g)$/i.test(entry.name) && !referenced.has(target)) await unlink(target);
  }
}
console.log(JSON.stringify({ images: Object.keys(manifest).length, originalBytes: before, optimizedFullSizeBytes: after, reduction: `${(100 * (1 - after / before)).toFixed(1)}%` }, null, 2));
