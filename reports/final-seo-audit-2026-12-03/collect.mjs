// Read-only inspection of application files; writes audit evidence only.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
const out = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
fs.mkdirSync(out, { recursive: true });
const save = (name, value) => fs.writeFileSync(path.join(out, name), JSON.stringify(value, null, 2) + '\n');
const read = file => fs.readFileSync(file, 'utf8');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const clean = s => s.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(m => [m[1], m[2] ?? '']));
const names = ['home', 'restoran', 'smestaj', 'proslave', 'kontakt'];
const routes = ['/', '/restoran/', '/smestaj/', '/proslave/', '/kontakt/'];
const files = ['index.html', ...names.slice(1).map(n => `${n}/index.html`)];

if (process.argv.includes('--network')) {
  const prod = path.join(out, 'production');
  fs.mkdirSync(prod, { recursive: true });
  const probes = [
    ...routes.map((route, i) => ({ name: names[i], url: 'https://etnoselodukat.rs' + route })),
    ...['/magaze', '/magaze.html', '/magaze?audit=1', '/magaze.html?audit=1', '/restoran', '/nepostojeca-audit-20261203/', '/audit-nepostojeca/duboka/putanja/', '/robots.txt', '/sitemap.xml'].map((route, i) => ({ name: 'probe-' + i, url: 'https://etnoselodukat.rs' + route })),
    { name: 'http', url: 'http://etnoselodukat.rs/restoran/?audit=1' },
    { name: 'www', url: 'https://www.etnoselodukat.rs/restoran/?audit=1' },
  ];
  async function probe(p) {
    try {
      const {stdout, stderr} = await run('curl.exe', ['-sS', '--max-time', '30', '--compressed', '-D', path.join(prod, p.name + '.headers.txt'), '-o', path.join(prod, p.name + '.body'), '-w', '%{json}', p.url]);
      return { ...p, exitCode: 0, metrics: JSON.parse(stdout), stderr };
    } catch(e) { return { ...p, exitCode: e.code, error: e.stderr || e.message, metrics: (() => {try{return JSON.parse(e.stdout)}catch{return null}})() }; }
  }
  const results = await Promise.all(probes.map(probe));
  const homeFile = path.join(prod, 'home.body');
  if (fs.existsSync(homeFile)) {
    const html = read(homeFile);
    const asset = html.match(/(?:src|href)="(\/assets\/[^" ]+\.js)"/)?.[1];
    const image = html.match(/(?:src|href)="(\/images\/optimized\/[^" ]+\.webp)"/)?.[1];
    for (const [name, url] of [['js',asset],['image',image]]) if(url) results.push(await probe({name, url:'https://etnoselodukat.rs'+url}));
  }
  save('http-results.json', { capturedAt: new Date().toISOString(), note: 'One public request per URL; not CWV or a controlled speed comparison.', results });
  const psi = await Promise.all(['mobile', 'desktop'].map(async strategy => {
    try {
      const {stdout} = await run('curl.exe', ['-sS', '--max-time', '55', `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https%3A%2F%2Fetnoselodukat.rs%2F&strategy=${strategy}`], {maxBuffer: 20*1024*1024});
      const result = JSON.parse(stdout); save('lighthouse-' + strategy + '.json', result);
      return { strategy, measured: !!result.lighthouseResult, error: result.error || null };
    } catch(e) { return { strategy, measured:false, error:e.stderr || e.message }; }
  }));
  save('lighthouse-status.json', psi);
  console.log(JSON.stringify({http:results.map(r=>({name:r.name,status:r.metrics?.http_code,redirect:r.metrics?.redirect_url,error:r.error})),psi},null,2));
  process.exit(0);
}

const baseline = JSON.parse(read('reports/baseline-2026-12-02/metadata.json'));
const oldBundles = JSON.parse(read('reports/baseline-2026-12-02/bundles.json'));
const oldLinked = JSON.parse(read('reports/baseline-2026-12-02/page-linked-bundles.json'));
const bundles = fs.readdirSync('dist/assets').filter(f=>/\.(js|css)$/.test(f)).map(file=>{
  const data=fs.readFileSync('dist/assets/'+file);
  return {file:'assets/'+file,type:path.extname(file).slice(1),bytes:data.length,gzipBytes:zlib.gzipSync(data).length,brotliBytes:zlib.brotliCompressSync(data).length,sha256:hash(data)};
});
const pages = files.map((file,i)=>{
  const html=read('dist/'+file); const allTags=[...html.matchAll(/<(?:meta|link|img)\b[^>]*>/g)].map(m=>({tag:m[0],...attrs(m[0])}));
  const meta = key => allTags.find(t=>t.name===key || t.property===key)?.content;
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const headings=[...html.matchAll(/<h([123])\b[^>]*>(.*?)<\/h\1>/gs)].map(m=>({level:'h'+m[1],text:clean(m[2])}));
  const images=allTags.filter(t=>t.tag.startsWith('<img'));
  const ids=graph['@graph'].map(x=>x['@id']).filter(Boolean);
  const main=html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] || '';
  const links=[...main.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)].map(m=>({href:m[1],text:clean(m[2])}));
  const refs=new Set([...html.matchAll(/(?:href|src)="\/?(assets\/[^" ]+\.(?:js|css))"/g)].map(m=>m[1]));
  const pageBundles=bundles.filter(b=>refs.has(b.file));
  const old=baseline.find(b=>b.path===routes[i])?.local;
  fs.mkdirSync(path.join(out,'html',names[i]),{recursive:true}); fs.writeFileSync(path.join(out,'html',names[i],'index.html'),html);
  return {route:routes[i],file,bytes:Buffer.byteLength(html),title:html.match(/<title>(.*?)<\/title>/s)?.[1],description:meta('description'),canonical:allTags.find(t=>t.rel==='canonical')?.href,robots:meta('robots'),lang:html.match(/<html[^>]*lang="([^"]+)"/)?.[1],ogTitle:meta('og:title'),ogDescription:meta('og:description'),twitterTitle:meta('twitter:title'),twitterDescription:meta('twitter:description'),counts:{title:(html.match(/<title>/g)||[]).length,description:allTags.filter(t=>t.name==='description').length,canonical:allTags.filter(t=>t.rel==='canonical').length,h1:headings.filter(h=>h.level==='h1').length,images:images.length,missingAlt:images.filter(t=>!Object.hasOwn(t,'alt')).length,decorativeAlt:images.filter(t=>t.alt==='').length},headings,links,prerendered:html.includes('data-prerendered="true"'),mainTextCharacters:clean(main).length,graphTypes:graph['@graph'].map(x=>x['@type']),graphIds:ids,duplicateGraphIds:ids.filter((x,j)=>ids.indexOf(x)!==j),graph,assets:pageBundles,before:old};
});
const totals = list => Object.fromEntries(['js','css'].map(type=>[type,{bytes:list.filter(b=>b.type===type).reduce((a,b)=>a+b.bytes,0),gzipBytes:list.filter(b=>b.type===type).reduce((a,b)=>a+b.gzipBytes,0),brotliBytes:list.filter(b=>b.type===type).reduce((a,b)=>a+b.brotliBytes,0)}]));
const manifest=JSON.parse(read('src/image-manifest.json')); const oldImages=JSON.parse(read('reports/baseline-2026-12-02/images.json'));
const images=Object.entries(manifest).filter(([source])=>/dukat-banner|wednesday|stay-hero|celebration-offer|restaurant-homestead/.test(source)).map(([source,variants])=>({source,variants:variants.map(v=>{const old=oldImages.find(x=>x.source===source)?.variants.find(x=>x.width===v.width);const bytes=fs.statSync('public/'+v.src).size;return {...v,bytes,beforeBytes:old?.bytes,savedBytes:old?old.bytes-bytes:null}})}));
const summary={capturedAt:new Date().toISOString(),pages,bundles,totals:{before:totals(oldBundles),after:totals(bundles)},linked:pages.map(p=>({route:p.route,before:totals(oldLinked.find(x=>x.page===p.route)?.assets || []),after:totals(p.assets)})),images,note:'Asset sums are build inventory / HTML-linked assets, not browser transfer, coverage or CWV.'};
save('local-audit.json',summary);
fs.writeFileSync(path.join(out,'stranice-pre-posle.txt'), pages.map(p=>[
  'STRANICA: '+p.route,
  'PRE TITLE: '+p.before.title,
  'POSLE TITLE: '+p.title,
  'PRE DESCRIPTION: '+p.before.description,
  'POSLE DESCRIPTION: '+p.description,
  'PRE H1: '+p.before.h1.join(' | '),
  'POSLE CANONICAL: '+p.canonical,
  'ROBOTS: '+p.robots,
  'OPEN GRAPH: '+p.ogTitle+' | '+p.ogDescription,
  'TWITTER: '+p.twitterTitle+' | '+p.twitterDescription,
  'HEADING STRUKTURA:', ...p.headings.map(h=>h.level.toUpperCase()+': '+h.text),
  'LINKOVI U MAIN SADRZAJU:',...p.links.map(l=>l.text+' -> '+l.href),
  'HTML BYTES PRE/POSLE: '+p.before.bytes+' / '+p.bytes,
  ''].join('\n')).join('\n'), 'utf8');
for(const file of ['robots.txt','sitemap.xml','_headers','_redirects','404.html']) fs.copyFileSync('dist/'+file,path.join(out,file));
console.log(JSON.stringify({pages:pages.map(({route,title,counts,headings,bytes})=>({route,title,counts,headings,bytes})),totals:summary.totals,linked:summary.linked,images},null,2));
