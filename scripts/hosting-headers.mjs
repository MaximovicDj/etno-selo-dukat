// Cloudflare Pages reads this policy from dist/_headers. Never cache HTML
// immutably, and do not assume that every file in /assets is versioned.
export function hostingHeaders(assetFiles, imageManifest) {
  const immutable = new Set();
  for (const file of assetFiles) {
    if (/^assets\/[^/]+-[\w-]{8}\.(?:js|css)$/.test(file)) immutable.add(`/${file}`);
  }
  for (const variants of Object.values(imageManifest)) {
    for (const variant of variants) {
      const match = variant.src.match(/^(images\/optimized\/[^/]+-[a-f0-9]{10}-)\d+\.webp$/);
      // One rule per source/hash keeps all widths under Pages' 100-rule limit.
      if (match) immutable.add(`/${match[1]}*.webp`);
    }
  }
  if (immutable.size + 1 > 100) throw new Error('Cloudflare Pages _headers exceeds 100 rules; revise image rule grouping before deployment.');
  const revalidate = 'public, max-age=0, must-revalidate';
  return [
    '# Generated at build time; edit scripts/hosting-headers.mjs, not dist/_headers.',
    '/*', `  Cache-Control: ${revalidate}`,
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    ...[...immutable].sort().map(route => `\n${route}\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable`),
    '',
  ].join('\n');
}
