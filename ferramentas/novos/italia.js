// Itália (IT): dossiê do ChatGPT de 11/11/2026. Só o que era novo e conferido na página:
// Seaspin Leppa Slim, Seika Sogy Jig (60 g), Rapture Slow Pitch / ST Smash / Spin Jig / Mad Rusher (híbridos aprovados) e a marca Nomura (Rama e Genzai).
// Já estavam no catálogo: Molix (5), Seaspin Leppa Jig, Seika (6) e Rapture (4). Fora: Jugulo Wide TG (só PDF), Talisman (peso em conflito), Nomura Splinter (sem peso).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

gravarFabricante({ id: 'nomura', name: 'Nomura', nameJa: null, country: 'IT', website: 'https://unijags.com/pages/nomura',
  summary: 'Marca comercial do catálogo Unijags, da empresa italiana Lineaeffe (Lineaeffe Fishing). Apesar do nome japonês, o nome indica só o conceito de design: a origem da marca é a Itália.', history: '' });
const af = path.join(DATA, 'manufacturers', 'nomura.json'); const f = lerJson(af); f.country = 'IT'; f.countrySource = 'declarada'; f.manufacturingCountry = null; gravarJson(af, f);

const ogDe = async url => { const h = await baixar(url); const o = h.match(/og:image['"][^>]*content=['"]([^'"]+)['"]/i) || h.match(/content=['"]([^'"]+)['"][^>]*property=['"]og:image['"]/i); return o ? o[1].replace(/&amp;/g, '&').replace(/^http:/, 'https:') : null; };
const fmt = w => String(w).replace('.', ',');
const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });

// Seaspin Leppa Slim: uma página por peso
const LS = [8, 18, 28, 38, 48].map(w => ({ w, url: `https://seaspin.com/product/leppa-${w}-slim/?lang=en` }));
const imgs = [];
for (const p of LS) { p.img = await ogDe(p.url).catch(() => null); if (p.img && !imgs.includes(p.img)) imgs.push(p.img); await pausa(500); }
await gravarModelo({ fab: 'seaspin', slug: 'leppa-slim', name: 'Leppa Slim', nameJa: null, url: LS[0].url, urls: LS.map(p => p.url), sizes: LS.map(p => m(p.w)), colors: [], galeria: imgs, description: '', features: [] });
ajusta('seaspin', 'leppa-slim', j => {
  j.description = { ja: '', en: '', pt: 'Leppa Slim: 8, 18, 28, 38 e 48 g (a listagem oficial cita também 58 g, sem página própria, que não foi cadastrada). Dados e fotos das páginas da Seaspin; as cores não foram cadastradas.' };
  j.discontinued = false;
  j.versions = LS.map((p, i) => ({ id: `${p.w}g`, name: `${p.w} g`, nameJa: null, isNew: false, image: j.images.gallery[imgs.indexOf(p.img)] || null, sourceImage: p.img, url: p.url, sizes: [{ weightG: p.w, lengthMm: null, widthMm: null, priceJpy: null }], colors: [] }));
});

// Seika Sogy Jig: só 60 g (a página lista também 100, 150 e 200 g)
const SG = 'https://www.tubertini.it/en/catalogo/prodotto/sogy-jig-id2679/';
const hs = await baixar(SG); const ms = hs.match(/\/media\/__sized__\/images\/[^"']*Sogy[^"']*\.jpg/i);
await gravarModelo({ fab: 'seika', slug: 'sogy-jig', name: 'Sogy Jig', nameJa: null, url: SG, urls: [SG], sizes: [m(60)], colors: [], galeria: ms ? ['https://www.tubertini.it' + ms[0]] : [], description: '', features: [] });
ajusta('seika', 'sogy-jig', j => { j.description = { ja: '', en: '', pt: 'Sogy Jig: 60 g (a página lista também 100, 150 e 200 g, que não foram cadastrados). Dados e foto da página da Tubertini; as cores não foram cadastradas.' }; j.discontinued = false; });

// Rapture
const R = 'https://www.rapturelures.com/';
const RAP = [
  ['slow-pitch', 'Slow Pitch', R + 'catalogo2/p/1598/', [m(30, 73), m(40, 76), m(60, 82)], '181-12-3.jpg', ''],
  ['st-smash', 'ST Smash', R + 'eng/catalogo2/p/749/', [m(33, 95)], '180-19-8.jpg', ''],
  ['spin-jig', 'Spin Jig', R + 'catalogo2/p/1649/', [m(3), m(5), m(8)], '180-20-2.jpg', ' Jig pequeno com lâmina na cauda (spin tail), aprovado como híbrido.'],
  ['mad-rusher-spintail-jig', 'Mad Rusher Spintail Jig', R + 'catalogo2/p/1652/', [m(10), m(14)], '188-21-70.jpg', ' Corpo metálico com lâmina na cauda (spin tail), aprovado como híbrido.'],
];
for (const [slug, name, url, sizes, arq, extra] of RAP) {
  await gravarModelo({ fab: 'rapture', slug, name, nameJa: null, url, urls: [url], sizes, colors: [], galeria: [R + 'upload/catalogo/' + arq], description: '', features: [] });
  ajusta('rapture', slug, j => { j.description = { ja: '', en: '', pt: `${name}: ${sizes.map(s => fmt(s.weightG)).join(', ')} g. Dados e foto da página da Rapture; as cores não foram cadastradas.${sizes.some(s => s.lengthMm) ? ' Comprimentos conforme a página.' : ''}${extra}` }; j.discontinued = false; });
}

// Nomura (Shopify da Unijags): cores com foto pelo código do produto
const UJ = 'https://cdn.shopify.com/s/files/1/0850/0504/1932/files/';
const NOM = [
  ['rama-jig', 'Rama Jig', 'https://unijags.com/products/esche-aritificiali-nomura-rama-jig', 'esche-aritificiali-nomura-rama-jig', [5, 7, 10, 14, 20, 28], 'NM4114', 5, ['Black/Silver', 'Pink/Silver', 'Blue/Silver', 'Hot Green/Silver']],
  ['genzai-jig', 'Genzai Jig', 'https://unijags.com/products/esche-artificiali-nomura-genzai-jig', 'esche-artificiali-nomura-genzai-jig', [18, 28, 40, 60], 'NM4125', 18, ['White Star', 'Lava Orange', 'Striped White', 'Hot Pink', 'Sea Blue', 'Mai Mai']],
];
for (const [slug, name, url, handle, pesos, pref, w0, cores] of NOM) {
  const p = JSON.parse(await baixar(`https://unijags.com/products/${handle}.json`)).product; await pausa(500);
  const colors = cores.map((c, i) => { const cod = `${pref}${String(i).padStart(2, '0')}${String(w0).padStart(2, '0')}`; const im = p.images.find(x => x.src.includes(cod + '-1')); return { code: String(i).padStart(2, '0'), name: c, nameJa: null, image: im ? im.src.replace(/^http:/, 'https:') : null }; });
  await gravarModelo({ fab: 'nomura', slug, name, nameJa: null, url, urls: [url], sizes: pesos.map(w => m(w)), colors, galeria: colors[0].image ? [colors[0].image] : [], description: '', features: [] });
  ajusta('nomura', slug, j => { j.description = { ja: '', en: '', pt: `${name}: ${pesos.join(', ')} g, em ${cores.length} cores. Dados e fotos da página da Nomura no catálogo Unijags (Lineaeffe).${slug === 'genzai-jig' ? ' A versão de 80 g não foi cadastrada.' : ''}` }; j.discontinued = false; });
}
