// Pacote 2 do ChatGPT (Drive "Claude aqui": GR Grécia, FR França, US Estados Unidos, IT Itália), conferido página a página.
// Só entram jigs com peso <= 60 g confirmado na página do modelo. Foto = imagem principal da própria página.
// País da marca: Seika/Rapture (IT), Sakura (FR), JYG e Ocean Tackle (US). Johnny Jigs e Explorer Tackle ficam sem país (o pacote deixou em branco).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const FAB = [
  { id: 'seika', name: 'Seika', country: 'IT', fonte: 'declarada', website: 'https://www.tubertini.it/en/catalogo/', summary: 'Linha de jigs da Tubertini (Itália), vendida no catálogo da empresa italiana de pesca.' },
  { id: 'rapture', name: 'Rapture', country: 'IT', fonte: 'declarada', website: 'https://www.rapturelures.com/eng/', summary: 'Marca italiana de iscas artificiais do grupo Trabucco, com catálogo próprio de jigs.' },
  { id: 'jyg-pro-fishing', name: 'JYG Pro Fishing', country: 'US', fonte: 'declarada', website: 'https://jygprofishing.com/', summary: 'Marca americana de jigs de slow pitch (linhas DEEP, SEMY, STRYKE e WYLD), vendida pela loja própria.' },
  { id: 'johnny-jigs', name: 'Johnny Jigs', country: null, fonte: null, website: 'https://johnnyjigs.com/', summary: 'Marca de slow pitch jigs com loja própria. O país de origem ainda não foi confirmado.' },
  { id: 'ocean-tackle-international', name: 'Ocean Tackle International', country: 'US', fonte: 'declarada', website: 'https://oceantackle.net/', summary: 'Fabricante americana de equipamentos de pesca, com loja própria.' },
  { id: 'sakura', name: 'Sakura', country: 'FR', fonte: 'declarada', website: 'https://www.sakura-fishing.com/', summary: 'Marca francesa de pesca (Sakura Fishing), com linha de metal jigs para pesca no mar.' },
];
for (const f of FAB) {
  gravarFabricante({ id: f.id, name: f.name, nameJa: null, country: f.country || 'JP', website: f.website, summary: f.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  d.country = f.country; d.countrySource = f.fonte; d.manufacturingCountry = null; gravarJson(a, d);
}

const TB = 'https://www.tubertini.it/en/catalogo/prodotto/', RP = 'https://www.rapturelures.com/eng/catalogo2/p/', SK = 'https://www.sakura-fishing.com/';
const mm = (w, l) => ({ weightG: w, lengthMm: l ?? null });
// [fab, slug, nome, urlPagina, tamanhos, tipoDeFoto]
const FAM = [
  ['seika', 'mahi-jig', 'Mahi Jig', TB + 'mahi-jig-id3731/', [20, 30, 40, 50, 60].map(w => mm(w)), 'tub'],
  ['seika', 'stefa-jig', 'Stefa Jig', TB + 'stefa-jig-id3733/', [mm(60)], 'tub'],
  ['seika', 'isak-jig', 'Isak Jig', TB + 'isak-jig-id3732/', [mm(60)], 'tub'],
  ['seika', 'mini-jig', 'Mini Jig', TB + 'seika-mini-jig-id1482/', [3, 5.5, 8.5].map(w => mm(w)), 'tub'],
  ['seika', 'niki-jig', 'Niki Jig', TB + 'niki-jig-id3313/', [14, 28].map(w => mm(w)), 'tub'],
  ['rapture', 'asami-casting-jig', 'Asami Casting Jig', RP + '750/', [7, 14, 21, 28, 40, 60].map(w => mm(w)), 'rap'],
  ['rapture', 'chibi-cast-jig', 'Chibi Cast Jig', RP + '751/', [5, 7, 11].map(w => mm(w)), 'rap'],
  ['rapture', 'chibi-gun-jig', 'Chibi Gun Jig', RP + '752/', [16, 28].map(w => mm(w)), 'rap'],
  ['rapture', 'shirasu-cast', 'Shirasu Cast', RP + '754/', [20, 30, 40, 60].map(w => mm(w)), 'rap'],
  ['ocean-tackle-international', 'degen-jig', 'Degen Jig', 'https://oceantackle.net/ocean-tackle-international-degen-jig/', [mm(60)], 'og'],
  ['ocean-tackle-international', 'ricochet-jig', 'Ricochet Jig', 'https://oceantackle.net/ocean-tackle-international-ricochet-jig/', [mm(60)], 'og'],
  ['sakura', 'lisa-loca-zn', 'Lisa Loca Zn', SK + 'leurre/lisa-loca-zn-jig/', [mm(5, 46), mm(10, 58), mm(20, 76), mm(30, 85), mm(40, 95), mm(60, 108)], 'og'],
  ['sakura', 'eskast-zn', 'Eskast Zn', SK + 'leurre/eskast-zn/', [mm(25, 90), mm(30, 100)], 'og'],
  ['sakura', 'loujig', 'Loujig', SK + 'leurre/loujig/', [mm(15, 55), mm(20, 60), mm(25, 65), mm(30, 70), mm(40, 75)], 'og'],
  ['sakura', 'loujig-zn', 'Loujig Zn', SK + 'leurre/loujig-zn/', [mm(15, 57), mm(20, 62), mm(25, 68), mm(30, 72), mm(40, 79)], 'og'],
  ['sakura', 'orion-jig', 'Orion Jig', SK + 'leurre/metal-jigs-orion-jig/', [mm(60, 80)], 'og'],
  ['sakura', 'locolong-jig', 'Locolong Jig', SK + 'leurre/metal-jigs-locolong-jig/', [mm(60, 115)], 'og'],
  ['sakura', 'lisa-loca-jig', 'Lisa Loca Jig', SK + 'archive/metal-jigs-lisa-loca-jig-7-14-21-g/', [mm(7, 49), mm(14, 60), mm(21, 70)], 'og'],
  ['sakura', 'mirror-jig', 'Mirror Jig', SK + 'archive/metal-jigs-mirror-jig/', [mm(18, 60), mm(28, 65), mm(38, 85)], 'og'],
  ['sakura', 'crazy-anchoa', 'Crazy Anchoa', SK + 'archive/metal-jigs-crazy-anchoa/', [mm(7, 43), mm(30, 68)], 'og'],
  ['sakura', 'pazzo-jig', 'Pazzo Jig', SK + 'archive/metal-jigs-pazzo-jig/', [mm(20, 65), mm(30, 72), mm(40, 81)], 'og'],
  ['sakura', 'lento-slow-jig', 'Lento Slow Jig', SK + 'archive/metal-jigs-lento-slow-jig/', [mm(20, 66), mm(30, 74), mm(40, 82), mm(60, 90)], 'og'],
  ['sakura', 'spinback-jig', 'Spinback Jig', SK + 'archive/metal-jigs-spinback-jig/', [mm(20, 62)], 'og'],
];
const LOJA = { seika: 'da Tubertini', rapture: 'da Rapture', 'ocean-tackle-international': 'da Ocean Tackle', sakura: 'da Sakura Fishing', 'explorer-tackle': 'da Flashmer' };
const abs = (u, base) => new URL(u.replace(/&amp;/g, '&'), base).href;
const ogDe = h => { const m = h.match(/og:image['"] content=['"]([^'"]+)['"]/i) || h.match(/property=['"]og:image['"][^>]*content=['"]([^'"]+)['"]/i); return m ? m[1].replace(/&amp;/g, '&') : null; };
async function foto(url, tipo) {
  const h = await baixar(url);
  if (tipo === 'tub') { const m = h.match(/\/media\/__sized__\/images\/[^"']+\.jpg/); return m ? abs(m[0], 'https://www.tubertini.it/') : null; }
  if (tipo === 'rap') { const m = h.match(/upload\/catalogo\/\d+-\d+-\d+\.jpg/); return m ? 'https://www.rapturelures.com/' + m[0] : null; }
  const o = ogDe(h); return o ? abs(o, url) : null;
}
const fmt = w => String(w).replace('.', ',');
const gravar = async ({ fab, slug, name, url, sizes, img, imgs, desc, colors = [], versoes }) => {
  await gravarModelo({ fab, slug, name, nameJa: null, url, urls: versoes ? versoes.map(v => v.url) : [url], sizes, colors, galeria: imgs || (img ? [img] : []), description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: desc }; j.discontinued = false; gravarJson(a, j); return { a, j };
};

for (const [fab, slug, name, url, sizes, tipo] of FAM) {
  const img = await foto(url, tipo).catch(() => null); await pausa(400);
  if (!img) { console.log(`   ! sem foto: ${fab}/${slug} (não cadastrado)`); continue; }
  const pesos = sizes.map(s => s.weightG);
  const comp = sizes.some(s => s.lengthMm) ? ' Comprimentos conforme a tabela da página.' : '';
  await gravar({ fab, slug, name, url, sizes, img, desc: `${name}: ${pesos.map(fmt).join(', ')} g. Dados e foto da página ${LOJA[fab]}; as cores não foram cadastradas.${comp}` });
}

// Shopify (JYG Pro Fishing e Johnny Jigs): uma ficha por linha, uma versão por peso, com as cores da variante.
const sh = async (host, handle) => JSON.parse(await baixar(`https://${host}/products/${handle}.json`)).product;
const JYG = [
  ['deep', 'DEEP', [['deep-og-collection-15g', 15], ['deep-og-collection-25g', 25], ['deep-og-collection-50g', 50]]],
  ['semy', 'SEMY', [['semy-og-collection-15g', 15], ['semy-og-collection-30g', 30], ['semy-og-collection-60g', 60]]],
  ['stryke', 'STRYKE', [['stryke-og-collection-20g', 20], ['stryke-og-collection-40g', 40]]],
  ['wyld', 'WYLD', [['wyld-og-collection-20g', 20], ['wyld-og-collection-60g', 60]]],
];
for (const [slug, name, prods] of JYG) {
  const vs = []; const imgs = [];
  for (const [handle, w] of prods) {
    const p = await sh('jygprofishing.com', handle); await pausa(400);
    const nomes = [...new Set(p.variants.map(v => (v.option1 || '').trim()).filter(Boolean))].map(c => c.toLowerCase().replace(/\b\w/g, x => x.toUpperCase()));
    const img = p.images[0]?.src.replace(/^http:/, 'https:'); if (img && !imgs.includes(img)) imgs.push(img);
    vs.push({ w, handle, img, nomes, url: `https://jygprofishing.com/products/${handle}` });
  }
  const pesos = vs.map(v => v.w);
  const todas = [...new Set(vs.flatMap(v => v.nomes))];
  const colors = todas.map(c => ({ name: c, nameJa: null, weightsG: vs.filter(v => v.nomes.includes(c)).map(v => v.w) }));
  const { a, j } = await gravar({ fab: 'jyg-pro-fishing', slug, name: `${name} Collection`, url: vs[0].url, sizes: pesos.map(w => ({ weightG: w })), imgs, colors,
    desc: `${name} Collection (slow pitch jig da JYG Pro Fishing): ${pesos.join(', ')} g na linha comum (Collection). Dados e fotos da loja da marca; só pesos até 60 g foram cadastrados.`, versoes: vs });
  j.versions = vs.map(v => ({ id: `${v.w}g`, name: `${v.w} g`, nameJa: null, isNew: false, image: null, sourceImage: v.img, url: v.url, sizes: [{ weightG: v.w, lengthMm: null, widthMm: null, priceJpy: null }], colors: [] }));
  gravarJson(a, j);
}

// Johnny Jigs (Shopify): as versões são os tamanhos da própria página.
const JJ = [
  ['the-micro-runner', 'The Micro Runner', [['20g', 20], ['40g', 40]]],
  ['4-side-green-gold-slow-pitch-jig', '4-Side Slow Pitch Jig', [['60g Micro', 60]]],
];
for (const [handle, name, tams] of JJ) {
  const p = await sh('johnnyjigs.com', handle); await pausa(400);
  const img = p.images[0]?.src.replace(/^http:/, 'https:'); if (!img) { console.log('   ! sem foto: ' + handle); continue; }
  const sizes = tams.map(([, w]) => ({ weightG: w }));
  const slug = handle === 'the-micro-runner' ? 'the-micro-runner' : '4-side-slow-pitch-jig';
  await gravar({ fab: 'johnny-jigs', slug, name, url: `https://johnnyjigs.com/products/${handle}`, sizes, imgs: [img],
    desc: `${name}: ${sizes.map(s => s.weightG).join(', ')} g. Dados e foto da loja da marca; só tamanhos até 60 g foram cadastrados e as cores não foram cadastradas.` });
}
