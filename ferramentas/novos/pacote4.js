// Pacote 4 do ChatGPT (Drive "Claude aqui": NO, SE, FI, DK, RU), conferido página a página.
// Só jigs com peso <= 60 g confirmado na página. Foto = imagem principal da própria página.
// Híbridos/corpo em colher entram quando o fabricante chama de jig (decisão do dono). Fora: Nils Master (site mostra verificação anti-bot ao importador), híbridos (Pate Sliding Jig, Nils Master Jigger), Akvirs (site não abre), PrimJig (só revendedor), Kinetic (sem peso nas fichas).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const FAB = [
  { id: 'mustad', name: 'Mustad', country: 'NO', site: 'https://mustad-fishing.com/eu/collections/metal-jigs', fonte: 'declarada', summary: 'Tradicional fabricante norueguesa de anzóis e artigos de pesca, fundada em 1832 nos arredores de Gjøvik (Noruega).' },
  { id: 'fladen-fishing', name: 'Fladen Fishing', country: 'SE', site: 'https://fladenfishing.se/', fonte: 'declarada', summary: 'Empresa sueca de artigos de pesca (Fladen Fishing AB). O projeto e o desenvolvimento dos produtos são feitos na Suécia, segundo o próprio site.' },
  { id: 'westin', name: 'Westin', country: 'SE', site: 'https://www.westin-fishing.com/en/metal-lures', fonte: 'declarada', summary: 'Marca de pesca de origem sueca (a história oficial remonta a 1952). A empresa proprietária, Fairpoint Outdoors, fica hoje na Dinamarca.' },
  { id: 'kuusamon-uistin', name: 'Kuusamon Uistin', country: 'FI', site: 'https://kuusamonuistin.fi/en/collections/pystypilkit', fonte: 'declarada', summary: 'Fabricante finlandesa de iscas (Kuusamon Uistin), que se apresenta como produtora de iscas artesanais de qualidade finlandesa. Os jigs verticais ficam na coleção "pystypilkit".' },
  { id: 'stinger', name: 'Stinger', country: 'RU', site: 'https://profish.ru/', fonte: 'declarada_sem_prova', summary: 'Marca própria do distribuidor russo Profish (profish.ru). O país RU foi definido pelo dono do catálogo; não há página institucional que confirme a origem da marca.' },
];
for (const f of FAB) {
  gravarFabricante({ id: f.id, name: f.name, nameJa: null, country: f.country || 'JP', website: f.site, summary: f.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  d.country = f.country; d.countrySource = f.fonte; d.manufacturingCountry = null; gravarJson(a, d);
}
const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });
const ws = a => a.map(w => m(w));
const MU = 'https://mustad-fishing.com/', FL = 'https://fladenfishing.se/', KU = 'https://kuusamonuistin.fi/en/collections/pystypilkit/products/', NM = 'https://www.nilsmasterlures.com/product/';
// [fab, slug, nome, [páginas], tamanhos, {pesos por página}?]
const FAM = [
  ['mustad', 'mezashi-casting-jig', 'Mezashi Casting Jig', [MU + 'no/products/mcj'], ws([15, 20, 30, 40, 60])],
  ['mustad', 'zippy-jig', 'Zippy Jig', [MU + 'no/products/mjig01'], ws([40, 60])],
  ['mustad', 'tracershot-jig', 'Tracershot Jig', [MU + 'no/products/mjig07'], ws([15, 20, 25, 30, 40])],
  ['mustad', 'mezashi-slim-jig', 'Mezashi Slim Jig', [MU + 'eu/products/lmsj'], ws([40, 60])],
  ['fladen-fishing', 'rockbuddy-micro-shore-jig', 'Rockbuddy Micro Shore Jig', [FL + 'en/products/rockbuddy-micro-shore-jig'], ws([10])],
  ['fladen-fishing', 'rockbuddy-mini-shore-jig', 'Rockbuddy Mini Shore Jig', [FL + 'products/rockbuddy-mini-shore-jig'], ws([5])],
  ['fladen-fishing', 'rockbuddy-mini-jig', 'Rockbuddy Mini Jig', [FL + 'en/products/rockbuddy-mini-jig'], ws([6])],
  ['fladen-fishing', 'rockbuddy-micro-hokki-jig', 'Rockbuddy Micro Hokki Jig', [FL + 'en/products/rockbuddy-micro-hokki-jig'], ws([5])],
  ['fladen-fishing', 'norden', 'Norden', [FL + 'products/norden-28-300g'], ws([28, 40, 60])],
  ['fladen-fishing', 'norgepilken', 'Norgepilken', [FL + 'en/products/norgepilken-30-80g'], ws([30, 50])],
  ['fladen-fishing', 'haken', 'Haken', [FL + 'products/haken-100g'], ws([40, 60])],
  ['westin', 'herrix-jig', 'Herrix Jig', ['https://www.westin-fishing.com/en/metal-lures/herrix-jig'], ws([25, 40, 60])],
  ['kuusamon-uistin', 'ruska', 'Ruska', [KU + 'ruska-55-mm-6-g', KU + 'ruska-70-mm-9-g', KU + 'ruska-90-mm-20-g'], [m(6, 55), m(9, 70), m(20, 90)], [[6], [9], [20]]],
  ['kuusamon-uistin', 'lappi-loiste', 'Lappi-Loiste', [KU + 'lappi-loiste-70'], [m(19, 70)]],
  ['kuusamon-uistin', 'pilkkilatka-aluminium', 'Pilkkilätkä Aluminium', [KU + 'pilkkilatka-70-6'], [m(6, 70)]],
  ['kuusamon-uistin', 'varma', 'Varma', [KU + 'varma-45-5', KU + 'varma-55-8'], [m(5, 45), m(8, 55)], [[5], [8]]],
  ['kuusamon-uistin', 'pate-sliding-jig', 'Pate Sliding Jig', [KU + 'pate-liukupilkki-55-9'], [m(9, 55)]],
  ['kuusamon-uistin', 'soul', 'Soul', [KU + 'soul-70-8'], [m(8, 70)]],
  ['kuusamon-uistin', 'leija', 'Leija', [KU + 'leija-90-19'], [m(19, 90)]],
  ['kuusamon-uistin', 'serenadi', 'Serenadi', [KU + 'serenadi-70-9'], [m(9, 70)]],
  ['stinger', 'cheeky', 'Cheeky', ['https://profish.ru/letnij-katalog/primanki/primanki-dlja-morskoj-lovli/pilkery/stinger/pilker-stinger-cheeky'], ws([10, 15, 20, 30, 40, 60])],
];
const LOJA = { mustad: 'da Mustad', 'fladen-fishing': 'da Fladen Fishing', westin: 'da Westin', 'kuusamon-uistin': 'da Kuusamon Uistin', 'nils-master': 'da Nils Master', stinger: 'do distribuidor Profish' };
const fmt = w => String(w).replace('.', ',');
async function foto(url) {
  const h = await baixar(url);
  const o = h.match(/og:image['"] content=['"]([^'"]+)['"]/i) || h.match(/content=['"]([^'"]+)['"][^>]*property=['"]og:image['"]/i);
  if (!o) return null;
  let u = o[1].replace(/&amp;/g, '&').replace(/:443\//, '/').replace(/^http:/, 'https:');
  return new URL(u, url).href;
}
for (const [fab, slug, name, urls, sizes, grupos] of FAM) {
  const imgs = [];
  for (const u of urls) { const i = await foto(u).catch(() => null); if (i && !imgs.includes(i)) imgs.push(i); await pausa(500); }
  if (!imgs.length) { console.log(`   ! sem foto: ${fab}/${slug} (não cadastrado)`); continue; }
  const pesos = sizes.map(s => s.weightG);
  const comp = sizes.some(s => s.lengthMm) ? ' Comprimentos conforme o nome da página.' : '';
  await gravarModelo({ fab, slug, name, nameJa: null, url: urls[0], urls, sizes, colors: [], galeria: imgs, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${pesos.map(fmt).join(', ')} g. Dados e foto ${LOJA[fab]}; as cores não foram cadastradas.${comp}` };
  j.discontinued = false;
  if (grupos) j.versions = grupos.map((g, i) => ({ id: `${fmt(g[0]).replace(',', '_')}g`, name: g.map(fmt).join(' / ') + ' g', nameJa: null, isNew: false, image: j.images.gallery[i] || null, sourceImage: imgs[i] || null, url: urls[i],
    sizes: sizes.filter(s => g.includes(s.weightG)).map(s => ({ weightG: s.weightG, lengthMm: s.lengthMm, widthMm: null, priceJpy: null })), colors: [] }));
  gravarJson(a, j);
}
