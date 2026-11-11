// EUA (US): busca do ChatGPT (Califórnia, Golfo do México e resto do país), conferida página a página.
// Marcas com origem provada em página do próprio site (endereço): Ahi USA (Gardena, CA), P-Line (Brisbane, CA), Hogy (Falmouth, MA),
// Submission Fishing Co. (Jacksonville, FL), MDR Tackle (Orange Beach, AL) e AnglerCo (Lakeland, FL).
// Só pesos <= 60 g (onças convertidas: 1 oz = 28,35 g). Fora: epoxy jigs da Hogy (corpo de resina), pesos acima de 60 g, pendências de origem.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const FAB = [
  { id: 'ahi-usa', name: 'Ahi USA', site: 'https://promarahi.com/', summary: 'Marca da operação Promar & Ahi, de Gardena (Califórnia), com linha de jigs de jigging e slow pitch para a pesca costeira.' },
  { id: 'p-line', name: 'P-Line', site: 'https://p-line.com/', summary: 'Marca americana de linhas e iscas, com sede em Brisbane (Califórnia), com jigs de metal para a costa oeste.' },
  { id: 'hogy-lure-company', name: 'Hogy Lure Company', site: 'https://hogylures.com/', summary: 'Fabricante de Falmouth (Massachusetts), na Nova Inglaterra, com micro metal jigs e jigs de praia.' },
  { id: 'submission-fishing-co', name: 'Submission Fishing Co.', site: 'https://submissionfishing.com/', summary: 'Marca de slow pitch jigs sediada em Jacksonville (Flórida). A empresa informa parceiros de produção internacionais: a origem aqui é a da marca, não a da fabricação.' },
  { id: 'mdr-tackle', name: 'MDR Tackle', site: 'https://www.mdrtackle.com/', summary: 'Fabricante artesanal de jigs verticais, fundada em 2018 em Orange Beach (Alabama), com a indicação "Made in the USA" no site.' },
  { id: 'anglerco', name: 'AnglerCo', site: 'https://anglercofishing.com/', summary: 'Marca de jigs de Lakeland (Flórida), com famílias nomeadas por espécie.' },
];
for (const f of FAB) {
  gravarFabricante({ id: f.id, name: f.name, nameJa: null, country: 'US', website: f.site, summary: f.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a); d.country = 'US'; d.countrySource = 'declarada'; d.manufacturingCountry = null; gravarJson(a, d);
}
const OZ = 28.349523125; const g = oz => Math.round(oz * OZ * 100) / 100;
const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });
const https = u => (u || '').replace(/^http:/, 'https:').replace(/&amp;/g, '&');
const shop = async (host, handle) => JSON.parse(await baixar(`https://${host}/products/${handle}.json`)).product;
const limpa = c => c.replace(/^(HM|BH|SQ|SE) /, '').toLowerCase().replace(/\b\w/g, x => x.toUpperCase());
const fmt = w => String(w).replace('.', ',');
const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

/* paginas: [{ host, handle, w:[pesos desta página], l:{peso: mm}, url? }]  (uma ou várias páginas por família) */
async function familia({ fab, slug, name, tipo, paginas, desc, coresDe }) {
  const info = [];
  for (const p of paginas) { const j = await shop(p.host, p.handle); await pausa(500); info.push({ ...p, j, url: `https://${p.host}/products/${p.handle}` }); }
  const imgs = []; for (const i of info) { const s = https(i.j.images[0]?.src); i.img = s; if (s && !imgs.includes(s)) imgs.push(s); }
  const sizes = info.flatMap(i => i.w.map(w => m(w, i.l?.[w])));
  const nomesCor = i => (i.j.options.find(o => /color|finish|pattern/i.test(o.name))?.values) || (coresDe ? [coresDe(i)] : []);
  const todas = [...new Set(info.flatMap(nomesCor).map(limpa))];
  const colors = todas.map((c, k) => ({ code: String(k + 1).padStart(2, '0'), name: c, nameJa: null, weightsG: info.filter(i => nomesCor(i).map(limpa).includes(c)).flatMap(i => i.w) }));
  await gravarModelo({ fab, slug, name, nameJa: null, url: info[0].url, urls: info.map(i => i.url), sizes, colors, galeria: imgs, description: '', features: [] });
  ajusta(fab, slug, j => {
    j.description = { ja: '', en: '', pt: `${name}: ${sizes.map(s => fmt(s.weightG)).join(', ')} g${colors.length ? `, em ${colors.length} ${colors.length === 1 ? 'cor' : 'cores'}` : ''}. ${desc}` };
    j.discontinued = false;
    if (info.length > 1) j.versions = info.map(i => ({ id: `${fmt(i.w[0]).replace(',', '_')}g`, name: i.w.map(fmt).join(' / ') + ' g', nameJa: null, isNew: false, image: j.images.gallery[imgs.indexOf(i.img)] || null, sourceImage: i.img, url: i.url,
      sizes: i.w.map(w => ({ weightG: w, lengthMm: i.l?.[w] ?? null, widthMm: null, priceJpy: null })), colors: [] }));
  });
}
const H = 'hogylures.com', S = 'submissionfishing.com', A = 'anglercofishing.com', P = 'promarahi.com';
const nota = 'Pesos acima de 60 g não foram cadastrados. Dados e fotos da página oficial; onças convertidas para gramas.';
await familia({ fab: 'ahi-usa', slug: 'ikara', name: 'Ikara', paginas: [{ host: P, handle: 'ikara-jigs', w: [15, 21, 28, 40, 60] }], desc: 'Slow pitch jig vendido em pacote com 2 jigs iguais. ' + nota });
await familia({ fab: 'ahi-usa', slug: 'live-deception-flash', name: 'Live Deception Flash Jig', paginas: [{ host: P, handle: 'live-deception-flash-jigs-2-pack', w: [g(0.5), g(0.75), g(1), g(2)] }], desc: 'Vendido em pacote com 2 jigs iguais; tamanhos de 0,5 a 2 oz. ' + nota });
for (const [slug, name, handle, ws, nota2] of [['sassin-jig', "'Sassin Jig", 'sassin-jig', [g(1), g(2)], 'Tamanhos de 1 e 2 oz (a página vai até 6 oz).'], ['hex-bar-jig', 'Hex-Bar Jig', 'hex-bar-jig', [g(1.75)], 'Só o tamanho de 1,75 oz (a página vai até 16 oz).']]) {
  const url = `https://p-line.com/product/${handle}/`; const h = await baixar(url); await pausa(500);
  const o = h.match(/og:image['"][^>]*content=['"]([^'"]+)['"]/i); const img = o ? https(o[1]) : null;
  await gravarModelo({ fab: 'p-line', slug, name, nameJa: null, url, urls: [url], sizes: ws.map(w => m(w)), colors: [], galeria: img ? [img] : [], description: '', features: [] });
  ajusta('p-line', slug, j => { j.description = { ja: '', en: '', pt: `${name}: ${ws.map(fmt).join(', ')} g. ${nota2} Dados e foto da página da P-Line; as cores não foram cadastradas.` }; j.discontinued = false; });
}
// Hogy: uma página por tamanho
const IN = 25.4;
await familia({ fab: 'hogy-lure-company', slug: 'heavy-minnow-jig', name: 'Heavy Minnow Jig', desc: 'Micro metal para arremessos longos, com uma página por tamanho no site da Hogy. ' + nota,
  paginas: [{ host: H, handle: '1-2oz-heavy-minnow-jig-vmc', w: [g(0.5)], l: { [g(0.5)]: 38.1 } }, { host: H, handle: '3-4oz-2-heavy-minnow-jig-vmc', w: [g(0.75)], l: { [g(0.75)]: 50.8 } }, { host: H, handle: '1-1-4oz-3-heavy-minnow-jig', w: [g(1.25)], l: { [g(1.25)]: 76.2 } }, { host: H, handle: '2oz-3-heavy-minnow-jig', w: [g(2)], l: { [g(2)]: 76.2 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'peanut-jig', name: 'Peanut Jig', desc: 'Imita um bunker (menhaden) pequeno. ' + nota,
  paginas: [{ host: H, handle: 'copy-of-2oz-3-5inch-peanut-jig', w: [g(1)], l: { [g(1)]: 76.2 } }, { host: H, handle: '2oz-3-5inch-peanut-jig', w: [g(2)], l: { [g(2)]: 88.9 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'peanut-chovy-jig', name: "Peanut 'Chovy Jig", desc: 'Imita anchovas, silversides e outros pequenos peixes de isca. ' + nota,
  paginas: [{ host: H, handle: '3-8oz-2inch-peanut-jig', w: [g(0.375)], l: { [g(0.375)]: 50.8 } }, { host: H, handle: '5-8oz-2-5inch-peanut-chovy-jig', w: [g(0.625)], l: { [g(0.625)]: 63.5 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'squinnow-jig', name: 'Squinnow Jig', desc: 'A versão de 3,5 oz não foi cadastrada. ' + nota, paginas: [{ host: H, handle: '1-75oz-3inch-squinnow-jig', w: [g(1.75)], l: { [g(1.75)]: 76.2 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'peanut-sand-eel-jig', name: 'Peanut Sand Eel Jig', desc: 'Imita o peixe-lança (sand eel). ' + nota, paginas: [{ host: H, handle: '1-25oz-3-5-sand-eel-jig', w: [g(1.25)], l: { [g(1.25)]: 88.9 } }] });
// Submission
const SUB = 'Slow pitch jig. A página oficial vende cada faixa de peso separada. ';
await familia({ fab: 'submission-fishing-co', slug: 'sumo', name: 'Sumo Slow Pitch Jig', desc: SUB + nota, paginas: [{ host: S, handle: 'sumo-feather-weight-division', w: [20] }, { host: S, handle: 'submission-jigs-sumo', w: [40, 60] }] });
await familia({ fab: 'submission-fishing-co', slug: 'mercenary', name: 'Mercenary Slow Pitch Jig', desc: SUB + nota, paginas: [{ host: S, handle: 'mercenary-feather-weight-division', w: [20] }, { host: S, handle: 'submission-jigs-mercenary', w: [40, 60] }] });
await familia({ fab: 'submission-fishing-co', slug: 'sumo-micro', name: 'Sumo Micro Slow Pitch Jig', desc: 'Micro slow pitch de 10 e 15 g. ' + nota, paginas: [{ host: S, handle: 'micro-sumo-slow-pitch-jig', w: [10, 15] }] });
await familia({ fab: 'submission-fishing-co', slug: 'mercenary-micro', name: 'Mercenary Micro Slow Pitch Jig', desc: 'Micro slow pitch de 10 e 15 g. ' + nota, paginas: [{ host: S, handle: 'submission-jigs-micro-mercenary', w: [10, 15] }] });
await familia({ fab: 'submission-fishing-co', slug: 'ogre-jr-micro', name: 'Ogre Jr. Micro Slow Pitch Jig', desc: 'Micro slow pitch de 10 e 15 g. ' + nota, paginas: [{ host: S, handle: 'submission-jigs-micro-ogre-jr', w: [10, 15] }] });
await familia({ fab: 'submission-fishing-co', slug: 'death-blade-micro', name: 'Death Blade Micro Casting Jig', desc: 'Micro casting jig de 15 g com lâmina na cauda (híbrido, aprovado pela regra de entrar quando o fabricante chama de jig). ' + nota, paginas: [{ host: S, handle: 'submission-jigs-micro-death-blade-lightweight-division', w: [15] }] });
// AnglerCo: só 30 g está dentro do limite; o padrão do nome é acabamento, não modelo
for (const [slug, name, handle, cor] of [['imposter-jig', 'Imposter Jig', 'pinfish-imposter-jig', 'Pinfish'], ['rizz-jig', 'Rizz Jig', 'skibidi-sardine-rizz-jig', 'Skibidi Sardine'], ['widowmaker-jig', 'Widowmaker Jig', 'grim-pilchard-widowmaker-jig', 'Grim Pilchard'], ['squidlord-jig', 'Squidlord Jig', 'blood-mantle-squidlord-jig', 'Blood Mantle']])
  await familia({ fab: 'anglerco', slug, name, desc: `O padrão mostrado na página (${cor}) é um acabamento, não outro modelo. A página vai até 600 g; só o de 30 g foi cadastrado.`, paginas: [{ host: A, handle, w: [30] }], coresDe: () => cor });
// MDR: dois títulos com o mesmo corpo de 43 g (1,5 oz, 3 in): uma família, duas versões
const MD = 'https://www.mdrtackle.com/new-products/p/';
const mdr = [['Flash/Glow', MD + 't3temdznnu262lx6dcze8gipaeek9z'], ['Minnow', MD + '1-oz-minnow-jig-1']];
const mimgs = [];
for (const [, u] of mdr) { const h = await baixar(u); await pausa(500); const o = h.match(/og:image['"][^>]*content=['"]([^'"]+)['"]/i); mimgs.push(o ? https(o[1]).replace(/\?.*/, '?format=1500w') : null); }
await gravarModelo({ fab: 'mdr-tackle', slug: 'micro-jig-1-5-oz', name: '1.5 oz Micro Jig', nameJa: null, url: mdr[0][1], urls: mdr.map(x => x[1]), sizes: [m(43, 76.2)], colors: [], galeria: mimgs.filter(Boolean), description: '', features: [] });
ajusta('mdr-tackle', 'micro-jig-1-5-oz', j => {
  j.description = { ja: '', en: '', pt: '1.5 oz Micro Jig: 43 g e 76 mm (3 in), jig que afunda, com garatéia Mustad nº 6. O site vende duas versões com o mesmo corpo (Flash/Glow e Minnow), que aqui ficaram como uma família só. Dados e fotos da página da MDR Tackle.' };
  j.discontinued = false;
  j.versions = mdr.map(([n, u], i) => ({ id: n.toLowerCase().replace(/\W+/g, '-'), name: n, nameJa: null, isNew: false, image: j.images.gallery[i] || null, sourceImage: mimgs[i], url: u, sizes: [{ weightG: 43, lengthMm: 76.2, widthMm: null, priceJpy: null }], colors: [] }));
});
