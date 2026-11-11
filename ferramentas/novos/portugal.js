// Portugal (PT): Vega Fishing e mais um modelo da Barros Fishing (SLJ Funk), a partir dos links entregues pelo ChatGPT.
// Só pesos <= 60 g confirmados na página do modelo. ByFish (site sem modelos) e Cormoura (catálogo PDF 404) ficaram de fora.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

gravarFabricante({ id: 'vega-fishing', name: 'Vega Fishing', nameJa: null, country: 'PT', website: 'https://vegafishing.pt/',
  summary: 'Marca portuguesa de artigos de pesca (VEGA Fishing, Sintra), com varas, carretos, fios e uma gama de zagaias (jigs) para os pesqueiros ibéricos.', history: '' });
const af = path.join(DATA, 'manufacturers', 'vega-fishing.json'); const f = lerJson(af); f.country = 'PT'; f.countrySource = 'declarada'; f.manufacturingCountry = null; gravarJson(af, f);

const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });
const V = 'https://vegafishing.pt/produto/';
const VEGA = [
  ['furya', 'Zagaia Furya', V + 'zagaia-furya/', [m(20, 72), m(30, 82), m(40, 92)], ['50 Sardine', '51 Pink Sardine', '52 Flash Metal', '53 Blue Mackerel'], 'Zagaia de queda rápida, com pintura holográfica e olhos 3D.'],
  ['kamikaze', 'Zagaia Kamikaze', V + 'zagaia-kamikaze/', [m(20, 67), m(30, 75), m(40, 82)], ['50 Ayu', '51 Pink Sardine', '52 Metal Sardine', '53 Sardine'], 'Zagaia de queda lenta, com pintura holográfica metalizada e olhos 3D.'],
  ['killer-jack', 'Zagaia Killer Jack', V + 'zagaia-killer-jack/', [m(40, 87), m(60, 100)], ['10 Blue Pink', '11 Pink Sardine', '12 Flash Zebra'], 'Zagaia de queda rápida, com variações de movimento durante a queda e pintura holográfica.'],
  ['gollum', 'Gollum Jig', V + 'zagaia-gollum-80gr-50gr-35gr/', [m(35, 82), m(50, 94)], ['01 Live Ayu', '02 Bloody Mullet', '03 Electric Scales', '04 Silver Sardine', '05 Scales Pink Sardine', '06 Green Sardine', '07 Mirror Lime Ayu', '09 Aurora Ocean'], 'Zagaia em forma de "S" que imita um pequeno peixe ferido. A versão de 80 g não foi cadastrada.'],
];
const ogDe = async url => { const h = await baixar(url); const o = h.match(/og:image['"][^>]*content=['"]([^'"]+)['"]/i) || h.match(/content=['"]([^'"]+)['"][^>]*property=['"]og:image['"]/i); return o ? o[1].replace(/&amp;/g, '&') : null; };
const fmt = w => String(w).replace('.', ',');
for (const [slug, name, url, sizes, cores, desc] of VEGA) {
  const img = await ogDe(url).catch(() => null); await pausa(500);
  if (!img) { console.log('   ! sem foto: ' + slug); continue; }
  await gravarModelo({ fab: 'vega-fishing', slug, name, nameJa: null, url, urls: [url], sizes, colors: cores.map(c => ({ code: c.split(' ')[0], name: c.split(' ').slice(1).join(' '), nameJa: null })), galeria: [img], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'vega-fishing', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${sizes.map(s => fmt(s.weightG)).join(', ')} g, em ${cores.length} cores. ${desc} Dados e foto da página da Vega Fishing; os comprimentos seguem a página.` };
  j.discontinued = false; gravarJson(a, j);
}
// Barros Fishing: SLJ Funk (slow jigging), 40 e 60 g (a página também lista 80 g, não cadastrada). Cores 013, 014 e 017, conforme as fotos e o catálogo 2024.
const B = 'https://www.barrosfishing.com/source/produtos/amostras/';
const FU = 'https://www.barrosfishing.com/pt/produtos/amostras/slow-jigging/funk/';
await gravarModelo({ fab: 'barros-fishing', slug: 'funk', name: 'Funk', nameJa: null, url: FU, urls: [FU], sizes: [m(40), m(60)],
  colors: ['013', '014', '017'].map(c => ({ code: c, name: c, nameJa: null, image: B + `funk-${c}.jpg` })), galeria: [B + 'funk.jpg'], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'barros-fishing', 'funk.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: 'Funk (slow jigging): 40 e 60 g, em 3 cores (013, 014 e 017). Jig para águas até 40 ou 50 metros, usado para corvinas, robalos e achovas; com assist hook só na base, também funciona como casting jig. A página lista ainda 80 g, que não foi cadastrada. Dados e fotos da página da Barros Fishing.' };
j.discontinued = false; gravarJson(a, j);
