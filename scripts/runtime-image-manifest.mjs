// Encoding is build/audit metadata. Keep the authoritative manifest intact,
// while avoiding unused fields in the client bundle.
export function runtimeImageManifest(manifest) {
  return Object.fromEntries(Object.entries(manifest).map(([source, variants]) => [
    source, variants.map(({ width, height, src }) => ({ width, height, src })),
  ]));
}

export function runtimeImageManifestPlugin() {
  return {
    name: 'runtime-image-manifest',
    enforce: 'pre',
    transform(code, id) {
      const [file, query] = id.replaceAll('\\', '/').split('?');
      if (!file.endsWith('/src/image-manifest.json') || query !== 'runtime') return;
      // Return JSON for Vite's JSON plugin, not JavaScript or a second manifest.
      return JSON.stringify(runtimeImageManifest(JSON.parse(code)));
    },
  };
}
