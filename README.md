# Etno selo DUKAT

Static website built with Vue 3 and Vite. Visitor-facing content uses Serbian Cyrillic. Images are local; Google Fonts loads externally. There is no backend or online booking service.

Page creation, shared content ownership, accessibility checks and larger refactoring proposals are documented in [docs/odrzavanje-i-kvalitet.txt](docs/odrzavanje-i-kvalitet.txt).

## Development and build

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Upload the contents of `dist/` to a static host. Serve through HTTP. Routes: `/`, `/restoran/`, `/smestaj/`, `/proslave/`, `/kontakt/` and the legacy `/magaze.html`.

If the Vite config loader encounters Windows directory-access restrictions, use `npm run build -- --configLoader native`.

## Content and images

Edit copy, gallery entries, contact details and celebration packages in `src/content.js`. Restaurant menu text is in `src/restaurantMenu.js`; food gallery images are in `src/components/RestaurantExperience.vue`. Preserve Serbian Cyrillic visitor text, descriptive alt text and illustration labels.

Source images are in `public/images/`. Retain the originals of active images: `scripts/optimize-images.mjs` needs them to regenerate responsive variants. `public/images/optimized/` and `src/image-manifest.json` contain the generated variants and their mapping. Multiple widths of the same image are used for responsive loading.

After adding or replacing images:

```sh
npm run images:optimize -- --prune
npm run build
```

When removing an image, check content declarations, Vue components, CSS backgrounds and `src/backgroundImages.js`; remove its unused source, then regenerate the manifest with the command above. The prune option removes obsolete generated variants only. Restart the dev server after regeneration.

Original source photographs are retained unchanged. Generated photo variants use WebP quality 80 and a maximum width of 1440px, without upscaling. Logos, text and transparent artwork use lossless WebP; original menu posters stay available through their direct links. Images marked illustrative are generated artwork. The banner and two active images in `public/images/retouched/` were processed with AI and may contain reconstructed details.

`PhotoGallery` prepares its current image and both neighbors when it approaches the viewport. `ImageLightbox` prepares both neighbors on opening and navigation. The responsive preloader uses the same `src`, `srcset` and `sizes` as the visible image, waits for decoding, and keeps a bounded cache of 18 entries. Lightbox sizing accounts for image aspect ratio, dynamic viewport height, toolbar, caption and desktop gutters before the first request. Both views retain their displayed slide while a new image is loading; a status appears after 250ms. Stale navigation requests cannot replace the latest selection, and failed requests preserve the current slide. Neighbor preparation is speculative: an uncached image can still take time on a slow network.

Run `npm run test:gallery` for checks covering decode readiness, delayed status, network failure, rapid navigation, closing, responsive attributes and retrying requests after rotation. `reports/gallery-image-optimization.json` records the before/after image sizes. Detailed photographs may exceed the approximate 80–180KB mobile target even at quality 80.

The celebration gallery's hall photo uses `public/images/retouched/celebration-gallery-1-contrast-v3.png`, finished with the built-in image generation tool for slightly stronger contrast, warmer wood and clearer existing detail. Its predecessor, `celebration-gallery-1-clarity-v2.png`, is retained for rollback. The adjacent `celebrations/celebration-owner-01.png` served as a tonal reference. This is an AI photo edit; the prompt requests preservation of the scene and framing.

<details>
<summary>Hall photo v3: final editing prompt</summary>

Edit target: FIRST image, the portrait restaurant hall photograph. SECOND image is a tonal reference only, showing the same venue with richer warm wood, stronger clean contrast and crisp detail. Apply a restrained professional photo-finishing pass to the FIRST image so it fits the other gallery photos: modestly deepen blacks and wood tones, increase midtone/local contrast a little, add a small amount of natural saturation and warmth, and improve perceived sharpness on existing wood grain, chairs, tablecloth patterns and glassware. Preserve white walls/tablecloths as neutral clean whites and keep shadow detail. Keep this looking like a real photo, not HDR or an illustration. Preserve EXACT first-image camera viewpoint, portrait 3:4 framing, image boundaries, all objects, chairs, furniture positions, wall decorations, signs and any text, beams, ceiling, lamps, materials, proportions and lighting direction. Do not borrow any composition or objects from the second image. No additions, removals, retouching of the architecture, invented texture, crop, reframing, perspective correction, excessive orange cast, sharpening halos, oversaturation or crushed shadows. The change should be visible but tasteful: a slightly punchier, clearer version of the exact first photo. Output a portrait 3:4 image, ideally at the original 1086 by 1448 dimensions.

</details>

## Hosting

The build retains Brotli and gzip copies of text resources. Cloudflare Pages also provides native response compression; uploading sidecars does not by itself configure filename negotiation. Do not link to `.gz` or `.br` files or add a global Content-Encoding header.

Vite generates `dist/_headers` from the actual hashed JS/CSS bundle names and optimized image hash families. Only these receive `Cache-Control: public, max-age=31536000, immutable`; HTML and unversioned resources revalidate. The generator detaches the broader Cache-Control before setting an exception, and fails if the policy would exceed Cloudflare Pages' 100-rule limit. These headers apply to Pages static assets, not responses produced by Workers or Pages Functions.

Deploy the complete `dist/`, including `_headers` and `_redirects`. Publish atomically and retain previous hashed assets while older open pages may still request them. Vite preview does not emulate Pages header/redirect rules. Run `npm run test:hosting` after the build to check the policy and all compression sidecars locally.

Manual DNS/TLS/www redirect steps, measured production behavior, email-obfuscation diagnostics and post-deployment acceptance checks are in [docs/hosting-tehnicki-seo.txt](docs/hosting-tehnicki-seo.txt). No dashboard changes or deployments are performed by the build.

## Search visibility and publishing

`npm run build` generates complete HTML for all six entry pages using the same Vue components as the interactive site. Vue hydrates this HTML in the browser. There is no production Node server requirement. Real image URLs, responsive sources, intrinsic dimensions and native lazy loading are included in the HTML. Keep the prerender step before compression in `postbuild`.

Page titles, descriptions and canonical routes are defined in `site.config.js`. Visible text targets the venue's actual location: Mislođin near Obrenovac and Belgrade. The build adds local-business, website and page structured data. Unconfirmed hours and Google review scores are not included in that markup.

The confirmed public origin defaults to `https://etnoselodukat.rs` in `site.config.js`. Optionally copy `.env.example` to `.env.production` to override `SITE_URL` or configure it in the hosting build environment. This project expects deployment at the domain root. Rebuild after changing the domain.

The build automatically adds absolute canonical URLs, social sharing image URLs, breadcrumbs and `dist/sitemap.xml`, and references the sitemap from `dist/robots.txt`. These two files are generated from the page configuration rather than duplicated in `public/`, so their URLs stay consistent with canonical tags. The sitemap includes the five main pages. The legacy `/magaze.html` page points to `/smestaj/` as its canonical; new internal accommodation links use `/smestaj/`. Every page includes a visible Serbian Latin description in the footer alongside the Cyrillic content. Metadata is maintained in `site.config.js` and applied by `scripts/seo.mjs`.

For Cloudflare Pages, deploy `dist/`. Directory pages use trailing-slash URLs (for example `/restoran/`). `public/_redirects` permanently redirects both `/magaze` and `/magaze.html` to `/smestaj/`. `404.html` disables Cloudflare's default SPA fallback so unknown URLs produce a real 404 instead of the homepage. Confirm these status codes after deployment. Opening hours remain excluded from JSON-LD until the owner confirms them; Google ratings are not copied into self-serving business review markup.

After deployment: enable HTTPS and redirect alternate hosts to the chosen domain; preferably redirect `/magaze.html` to `/smestaj/` with a permanent server redirect. Verify the site in Google Search Console (DNS or HTML tag; `GOOGLE_SITE_VERIFICATION` supports the latter), submit `/sitemap.xml`, and inspect the five URLs. Check the actual server status codes, mobile performance and rendered structured data with Google's URL Inspection and Rich Results tools. Add the website address to the venue's Google Business Profile and keep its contact details consistent with the site. Rankings and indexing timing are controlled by search engines.
